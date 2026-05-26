"use client";
import { UserButton } from "@clerk/nextjs";
import { BookOpen, Refrigerator} from "lucide-react";
import React from "react";

const UserDropDown = () => {
  return (
    <UserButton
      appearance={{
        elements: {
          avatarBox: "h-12 w-12 ring-2 ring-yellow-300 shadow-md",
        },
      }}
    >
      <UserButton.MenuItems>
        <UserButton.Link
          label="My Recipes"
          labelIcon={<BookOpen size={16} />}
          href="/recipes"
        />

        <UserButton.Link
          label="My Pantry"
          labelIcon={<Refrigerator size={16} />}
          href="/pantry"
        />

        <UserButton.Action label="manageAccount" />
      </UserButton.MenuItems>
    </UserButton>
  );
};

export default UserDropDown;
