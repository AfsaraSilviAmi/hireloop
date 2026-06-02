"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@heroui/react";
import {
  FaFacebookF,
  FaDiscord,
  FaLinkedinIn,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden">
     {/* Globe/Grid Background */}


      {/* Content */}
      <div className="mx-auto max-w-7xl px-6 py-16">
        
        {/* Hero Text */}
        
        {/* Spacer */}
      

        {/* Bottom Footer */}
        <div className="grid gap-10 md:grid-cols-5">
          
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <Image src={"/logo.png"} alt="logo" width={100} height={100}></Image>
            </div>

            <p className="mt-4 max-w-sm text-sm leading-6 text-gray-400">
              The AI-native career platform. Built for people who take their
              work seriously.
            </p>

            {/* Socials */}
            <div className="mt-8 flex items-center gap-3">
              <Link
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-md border border-white/10 bg-white/5 transition hover:bg-white/10"
              >
                <FaFacebookF size={14} />
              </Link>

              <Link
                href="#"
                className="flex h-9 w-9 bg-[#564DED] items-center justify-center rounded-md border border-white/10 transition hover:bg-white/10"
              >
                <FaDiscord size={14} />
              </Link>

              <Link
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-md border border-white/10 bg-white/5 transition hover:bg-white/10"
              >
                <FaLinkedinIn size={14} />
              </Link>
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-[#302B84]">
              Product
            </h4>

            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <Link href="#">Job discovery</Link>
              </li>
              <li>
                <Link href="#">Worker AI</Link>
              </li>
              <li>
                <Link href="#">Companions</Link>
              </li>
              <li>
                <Link href="#">Salary data</Link>
              </li>
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-[#302B84]">
              Navigation
            </h4>

            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <Link href="#">Help center</Link>
              </li>
              <li>
                <Link href="#">Career library</Link>
              </li>
              <li>
                <Link href="#">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-[#302B84]">
              Resources
            </h4>

            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <Link href="#">Brand guideline</Link>
              </li>
              <li>
                <Link href="#">Newsroom</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-gray-500 md:flex-row">
          <p>Copyright © 2026 — Hireloop Ami</p>

          <div className="flex gap-5">
            <Link href="#">Terms & Policy</Link>
            <Link href="#">Privacy Guideline</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;