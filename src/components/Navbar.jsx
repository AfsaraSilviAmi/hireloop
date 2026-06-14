"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@heroui/react";
import { AnimatePresence, motion } from "framer-motion";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";
import Image from "next/image";
import { authClient } from "@/lib/auth-client";


const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const {
    data: session,
    isPending,
  } = authClient.useSession();

  const user = session?.user;

  const handleSignOut = async () => {
    await authClient.signOut();
  };

  const navLinks = [
  {
    name: "Browse Jobs",
    href: "/jobs",
  },
  {
    name: "Company",
    href: "/company",
  },
  {
    name: "Pricing",
    href: "/plans",
  },
];

const dashboardLinks = {
  seeker: "/dashboard/seeker",
  recruiter: "/dashboard/recruiter",
  admin: "/dashboard/admin"
}
if(user?.email){
  navLinks.push(
    {
      name: "Dashboard",
      href: dashboardLinks[user?.role || "seeker"]
    }
  )
}

  return (
    <nav className="sticky top-0 z-50 px-4 pb-2">
      <header className="max-w-7xl mx-auto backdrop-blur-xl rounded-2xl px-5 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo.png"
            alt="logo"
            width={100}
            height={40}
          />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-4 ml-auto">
          <div className="flex items-center gap-8 bg-[#1a1a1a] px-8 py-3 rounded-xl border border-white/5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-gray-300 hover:text-white transition"
              >
                {link.name}
              </Link>
            ))}

            <div className="h-5 w-[1px] bg-white/10" />

            {user ? (
              <div className="flex gap-2 items-center">
                <span>Hi, {user.name}</span>
                <Button
                  variant="danger-soft"
                  onClick={handleSignOut}
                >
                  Sign Out
                </Button>
              </div>
            ) : (
              <Link
                href="/login"
                className="text-sm text-indigo-400 hover:text-indigo-300 transition"
              >
                Sign In
              </Link>
            )}
          </div>

          <Button className="bg-white text-black font-medium px-6 rounded-xl">
            Get Started
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-3">
          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMenuOpen ? (
              <HiX className="w-7 h-7" />
            ) : (
              <HiOutlineMenuAlt3 className="w-7 h-7" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.2 }}
            className="md:hidden"
          >
            <div className="max-w-7xl mx-auto mt-3 bg-[#111111]/95 border border-white/10 backdrop-blur-xl rounded-2xl p-5">
              <div className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-gray-300 hover:text-white transition"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                ))}

                <div className="w-full h-[1px] bg-white/10 my-1" />

                {user ? (
                  <div className="flex flex-col gap-2">
                    <span>Hi, {user.name}</span>

                    <Button
                      variant="danger-soft"
                      onClick={handleSignOut}
                    >
                      Sign Out
                    </Button>
                  </div>
                ) : (
                  <Link
                    href="/login"
                    className="text-sm text-indigo-400 hover:text-indigo-300 transition"
                  >
                    Sign In
                  </Link>
                )}

                <Button className="bg-white text-black font-medium rounded-xl mt-2">
                  Get Started
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;