"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { LogOut, Menu, X } from "lucide-react";

interface NavbarProps {
  userName?: string | null;
  avatarUrl?: string | null;
  onLogout?: () => void;
}

function getInitials(name?: string | null) {
  if (!name) {
    return "QR";
  }

  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  return initials || "QR";
}

export function Navbar({ userName, avatarUrl, onLogout }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const showUserArea = Boolean(userName || avatarUrl || onLogout);

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      setIsMobileMenuOpen(false);
      setIsProfileMenuOpen(false);
    };

    if (isMobileMenuOpen || isProfileMenuOpen) {
      document.addEventListener("click", handleClickOutside);
      return () => {
        document.removeEventListener("click", handleClickOutside);
      };
    }
  }, [isMobileMenuOpen, isProfileMenuOpen]);

  const navigationLinks = [
    { label: "Site Principal", href: "https://semanadesi.com", external: true },
    { label: "Início", href: "/" },
    { label: "Ranking", href: "/ranking" },
    { label: "Admin", href: "/admin" },
  ];

  const handleLogout = () => {
    onLogout?.();
    setIsProfileMenuOpen(false);
  };

  return (
    <header className="sticky top-2 z-50 mx-auto w-[calc(100%-2rem)] max-w-[1328px] rounded-3xl bg-[#2b2b2b]/75 px-4 py-2 sm:px-6 lg:p-4 shadow-[0_2px_4px_0_rgba(0,0,0,0.25)] backdrop-blur-md">
      <div className="flex h-full items-center justify-between">
        {/* Logo */}
        <Link
          href="https://semanadesi.com"
          target="_blank"
          className="flex items-center gap-3 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 w-[10.956rem]"
        >
          <Image 
            src="/assets/logos/logo_horizontal_dark.svg" 
            alt="Semana de Sistemas de Informação" 
            width={180} 
            height={49} 
            className="w-full max-w-[180px] max-h-[49px] h-auto object-contain"
          />
        </Link>

        {/* Right Section: Desktop Navigation + User Area / Mobile Toggle */}
        <div className="flex items-center gap-4 lg:gap-6">
          {/* Desktop Navigation */}
          <nav className="hidden gap-6 lg:flex items-center">
            {navigationLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                className="text-base font-medium text-zinc-300 transition-all duration-150 hover:text-white hover:bg-gradient-to-r hover:from-transparent hover:to-zinc-800 px-2 py-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* User Area / Mobile Toggle */}
          <div className="flex items-center gap-4">
            {showUserArea && (
              <div className="hidden items-center gap-4 lg:flex">
              {avatarUrl || userName ? (
                <div className="relative">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsProfileMenuOpen(!isProfileMenuOpen);
                    }}
                    className="flex items-center gap-2 rounded-full border border-outline-primary bg-background-secondary px-3 py-2 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                  >
                    {avatarUrl ? (
                      <Image
                        src={avatarUrl}
                        alt={userName ? `Avatar de ${userName}` : "Avatar do usuário"}
                        width={40}
                        height={40}
                        className="h-10 w-10 rounded-full object-cover"
                      />
                    ) : (
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-600 text-xs font-bold text-white">
                          {getInitials(userName)}
                        </div>
                      )}
                      {userName && (
                        <span className="text-base text-zinc-300">{userName}</span>
                      )}
                    </button>

                    {/* Profile Dropdown */}
                    {isProfileMenuOpen && onLogout && (
                      <div className="absolute right-0 top-full mt-2 w-48 rounded-2xl border border-zinc-700 bg-zinc-900 shadow-lg">
                        <button
                          onClick={handleLogout}
                          className="flex w-full items-center gap-2 rounded-2xl px-4 py-3 text-base text-zinc-300 transition-all duration-150 hover:bg-zinc-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
                        >
                          <LogOut size={16} />
                          Sair
                        </button>
                      </div>
                    )}
                  </div>
                ) : null}
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsMobileMenuOpen(!isMobileMenuOpen);
              }}
              className="flex h-12 w-12 items-center justify-center rounded-2xl transition-all duration-150 hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 lg:hidden"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X size={24} className="text-zinc-300" />
              ) : (
                <Menu size={24} className="text-zinc-300" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <nav className="mt-4 flex flex-col gap-3 border-t border-zinc-700 pt-4 lg:hidden">
          {navigationLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              className="px-4 py-2 text-base font-medium text-zinc-300 transition-all duration-150 hover:text-white hover:bg-zinc-800 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}

          {showUserArea && avatarUrl && onLogout && (
            <>
              <div className="border-t border-outline-primary/20 my-3" />
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm text-content-primary transition-all duration-150 hover:text-brand hover:bg-background-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                <LogOut size={16} />
                Sair
              </button>
            </>
          )}
        </nav>
      )}
    </header>
  );
}