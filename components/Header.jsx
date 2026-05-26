import { SignInButton, SignUpButton } from "@clerk/nextjs";
import { BookOpen, CookingPot, Refrigerator, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import UserDropDown from "./UserDropDown";
import { checkUser } from "@/lib/checkUser";

const navItems = [
  {
    label: "My Recipes",
    href: "/recipes",
    icon: BookOpen,
  },
  {
    label: "My Pantry",
    href: "/pantry",
    icon: Refrigerator,
  },
  {
    label: "How To Cook?",
    href: "/how-to-cook",
    icon: CookingPot,
  },
];

const Header = async () => {
  const user = await checkUser();

  return (
    <header className="sticky top-0 z-10 border-b border-yellow-100 bg-gradient-to-r from-[#fffdf6] via-[#fff8e8] to-[#fff3d6] shadow-sm">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* LEFT */}
        <Link
          href={user ? "/Dashboard" : "/"}
          className="flex items-center gap-4"
        >
          <div className="relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl bg-white">
            <div className="absolute inset-0 bg-yellow-300/10 blur-xl" />

            <Image
              src="/images/logo1.png"
              alt="Chef Mind"
              fill
              priority
              className="object-contain scale-[2] p-2"
            />
          </div>

          <div className="hidden sm:block">
            <h1 className="text-xl font-black uppercase tracking-[0.22em] text-stone-800">
              Chef Mind
            </h1>

            <p className="text-sm text-stone-500">Plan smarter. Cook easier.</p>
          </div>
        </Link>

        {/* CENTER NAV */}
        <nav className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.label}
                href={item.href}
                className="flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-stone-700 transition-all duration-200 hover:bg-yellow-300 hover:text-stone-900 hover:shadow-md"
              >
                <Icon className="h-4 w-4" />

                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* RIGHT */}
        <div className="flex items-center gap-3">
          {!user ? (
            <>
              <SignInButton mode="modal">
                <button className="hidden rounded-full px-5 py-2 text-sm font-semibold text-stone-700 transition-all duration-200 hover:bg-yellow-300 hover:text-stone-900 sm:inline-flex">
                  Sign In
                </button>
              </SignInButton>

              <SignUpButton mode="modal">
                <button className="inline-flex items-center gap-2 rounded-full bg-yellow-300 px-5 py-3 text-sm font-bold text-stone-800 shadow-sm transition-all duration-200 hover:bg-yellow-400 hover:shadow-md">
                  <Sparkles className="h-4 w-4 text-stone-700" />

                  <span>Free Plan</span>
                </button>
              </SignUpButton>
            </>
          ) : (
            <>
              <Badge className="hidden items-center gap-2 rounded-full bg-yellow-300 px-5 py-3 text-sm font-bold text-stone-800 shadow-sm transition-all duration-200 hover:bg-yellow-400 hover:shadow-md md:inline-flex">
                <Sparkles className="h-4 w-4 text-stone-700" />

                <span>
                  {user.subscriptionTier === "pro" ? "Pro Chef" : "Free Plan"}
                </span>
              </Badge>

              <UserDropDown />
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
