import { currentUser,auth } from '@clerk/nextjs/server'

const STRAPI_API_URL=process.env.STRAPI_API_URL||'http://localhost:1337'
const STRAPI_API_TOKEN=process.env.STRAPI_API_TOKEN

export const checkUser = async() => {
    const user= await currentUser();
    if(!user)
    {
        console.log("User Not FOund")
        return null
    }
    if(!STRAPI_API_TOKEN)
    {
        console.log("STRAPI API TOKEN Not found");
        return null;
    }
    const {has}=await auth();
    const subscriptionTier=has({plan:"pro"})? "pro":"free";
    try{
     const existingUserReponse=await fetch( `${STRAPI_API_URL}/api/users?filters[clerkId][$eq]=${user.id}`,
        {
            headers:{
              Authorization:`Bearer ${STRAPI_API_TOKEN}`,
            },
            cache:"no-store",
        }

     );
     if(!existingUserReponse.ok)
     {
        const errText=await existingUserReponse.text();
        console.log(errText);
        return null;
     }
     const existingUserData=await existingUserReponse.json();
         if (existingUserData.length > 0) {
      const existingUser = existingUserData[0];

      if (existingUser.subscriptionTier !== subscriptionTier) {
        await fetch(`${STRAPI_API_URL}/api/users/${existingUser.id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${STRAPI_API_TOKEN}`,
          },
          body: JSON.stringify({ subscriptionTier }),
        });
      }
console.log(existingUser);
      return { ...existingUser, subscriptionTier };
    }
      const rolesResponse = await fetch(
      `${STRAPI_API_URL}/api/users-permissions/roles`,
      {
        headers: {
          Authorization: `Bearer ${STRAPI_API_TOKEN}`,
        },
      }
    );
    const rolesData = await rolesResponse.json();
    const authenticatedRole = rolesData.roles.find(
      (role) => role.type === "authenticated"
    );

    if (!authenticatedRole) {
      console.error("❌ Authenticated role not found");
      return null;
    }

    // Create new user
    const userData = {
      username:
        user.username || user.emailAddresses[0].emailAddress.split("@")[0],
      email: user.emailAddresses[0].emailAddress,
      password: `clerk_managed_${user.id}_${Date.now()}`,
      confirmed: true,
      blocked: false,
      role: authenticatedRole.id,
      clerkId: user.id,
      firstName: user.firstName || "",
      lastName: user.lastName || "",
      imageUrl: user.imageUrl || "",
      subscriptionTier,
    };

    const newUserResponse = await fetch(`${STRAPI_API_URL}/api/users`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${STRAPI_API_TOKEN}`,
      },
      body: JSON.stringify(userData),
    });

    if (!newUserResponse.ok) {
      const errorText = await newUserResponse.text();
      console.error("❌ Error creating user:", errorText);
      return null;
    }

    const newUser = await newUserResponse.json();
    return newUser;
  } catch (error) {
    console.error("❌ Error in checkUser:", error.message);
    return null;
  }
};

