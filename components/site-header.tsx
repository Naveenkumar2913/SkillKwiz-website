"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Blog", href: "/blog" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-3">
      <nav className="relative flex items-center justify-between w-full max-w-6xl mx-auto bg-[#335f92] text-white rounded-b-3xl shadow-lg px-5 md:px-8 py-3 min-h-[76px]">

        {/* SkillKwiz Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 shrink-0"
          onClick={() => setIsMenuOpen(false)}
        >
          <Image
            src="/images/logo.png"
            alt="SkillKwiz Logo"
            width={55}
            height={48}
            priority
            className="w-12 h-12 object-contain"
          />

          <div className="flex flex-col leading-tight">
            <span className="text-white text-xl md:text-2xl font-bold">
              SkillKwiz
            </span>
            <span className="text-white/90 text-[9px] md:text-[10px]">
              How much do you know?
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-4 lg:gap-6">
          {navItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-3 text-sm lg:text-base transition-colors duration-300 ${
                  isActive
                    ? "text-yellow-400 font-semibold"
                    : "text-white hover:text-yellow-300"
                }`}
              >
                {item.name}

                <span
                  className={`absolute left-0 bottom-1 w-full h-0.5 bg-yellow-400 transition-transform duration-300 ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            );
          })}

          {/* Login */}
          <Link
            href="/login"
            className="px-4 py-2 text-sm font-semibold border border-white rounded-lg hover:bg-white hover:text-[#335f92] transition-all duration-300"
          >
            Login
          </Link>

          {/* Signup */}
          <Link
            href="/signup"
            className="px-4 py-2 text-sm font-semibold bg-yellow-400 text-[#00418d] rounded-lg hover:bg-yellow-300 transition-all duration-300"
          >
            Signup
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="md:hidden text-white p-2"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 w-full md:hidden flex flex-col items-center py-4 bg-[#335f92] rounded-b-3xl shadow-lg">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className={`w-full text-center py-3 text-base ${
                  pathname === item.href
                    ? "text-yellow-400 font-semibold"
                    : "text-white hover:text-yellow-300"
                }`}
              >
                {item.name}
              </Link>
            ))}

            <Link
              href="/login"
              onClick={() => setIsMenuOpen(false)}
              className="w-4/5 text-center mt-2 py-3 border border-white rounded-lg hover:bg-white hover:text-[#335f92] transition"
            >
              Login
            </Link>

            <Link
              href="/signup"
              onClick={() => setIsMenuOpen(false)}
              className="w-4/5 text-center mt-3 py-3 bg-yellow-400 text-[#00418d] font-semibold rounded-lg hover:bg-yellow-300 transition"
            >
              Signup
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}