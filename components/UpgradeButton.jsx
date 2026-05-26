"use client";

import {
Show,
  SignInButton,
} from "@clerk/nextjs";

import { CheckoutButton } from "@clerk/nextjs/experimental";

import { Button } from "@/components/ui/button";

const UpgradeButton = ({ subscriptionTier }) => {
    console.log("UpgradeButton"+subscriptionTier)
  return (
    <>
      {/* LOGGED IN USERS */}
      <Show when='signed-in'>
        <CheckoutButton
          planId="cplan_3DxYwe2b6IyIvvMbDVevqspoBmm"
          planPeriod="month"
          newSubscriptionRedirectUrl="/Dashboard"
          onSubscriptionComplete={() => {
            console.log("Subscription completed!");
          }}
          checkoutProps={{
            appearance: {
              elements: {
                drawerRoot: {
                  zIndex: 2000,
                },
              },
            },
          }}
        >
          <Button
            disabled={subscriptionTier === "pro"}
            className="
              w-full
              rounded-2xl
              bg-yellow-300
              py-6
              text-base
              font-black
              text-stone-800
              shadow-lg
              shadow-yellow-200
              transition-all
              duration-300
              hover:bg-yellow-400
              disabled:cursor-not-allowed
              disabled:bg-yellow-200
              disabled:text-stone-500
            "
          >
            {subscriptionTier === "pro"
              ? "Already Subscribed"
              : "Upgrade to Pro"}
          </Button>
        </CheckoutButton>
      </Show>

      {/* LOGGED OUT USERS */}
      <Show when='signed-out'>
        <SignInButton mode="modal">
          <Button
            className="
              w-full
              rounded-2xl
              bg-stone-800
              py-6
              text-base
              font-bold
              text-white
              transition-all
              duration-300
              hover:bg-stone-700
            "
          >
            Sign In to Continue
          </Button>
        </SignInButton>
      </Show>
    </>
  );
};

export default UpgradeButton;