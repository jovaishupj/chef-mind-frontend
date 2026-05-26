import { ClerkProvider } from "@clerk/nextjs";

const AuthLayout = ({ children }) => {
  return (
   
      <div className="flex min-h-screen items-center justify-center  px-4">
        
        <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl">
          {children}
        </div>

      </div>
   
  );
};

export default AuthLayout;