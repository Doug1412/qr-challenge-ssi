"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { LogOut, Menu, X } from "lucide-react";
import { createClient } from "@/utils/supabase/client";
import { User } from "@supabase/supabase-js";

interface NavbarProps {
  userName?: string | null;
  avatarUrl?: string | null;
  onLogout?: () => void;
}

function getInitials(name?: string | null) {
  if (!name) return "QR";

  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  return initials || "QR";
}

export function Navbar({ userName: propUserName, avatarUrl: propAvatarUrl, onLogout: propOnLogout }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  
  const [sessionUser, setSessionUser] = useState<User | null>(null);
  const router = useRouter();
  const supabase = createClient();

  // Refs para gerenciar os cliques fora dos menus
  const profileMenuRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setSessionUser(data.user);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setSessionUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, [supabase]);

  // Dá preferência para as props passadas pelo servidor, usa o client apenas como fallback
  const userName = propUserName || sessionUser?.user_metadata?.name || sessionUser?.user_metadata?.full_name;
  const avatarUrl = propAvatarUrl || sessionUser?.user_metadata?.avatar_url || sessionUser?.user_metadata?.picture;
  
  const handleLogout = async () => {
    if (propOnLogout) {
      propOnLogout();
    } else {
      await supabase.auth.signOut();
      router.refresh();
    }
    setIsProfileMenuOpen(false);
  };

  const showUserArea = Boolean(userName || avatarUrl || sessionUser);

  // Lógica robusta de fechar ao clicar fora (utilizando Refs)
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setIsProfileMenuOpen(false);
      }
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target as Node)) {
        setIsMobileMenuOpen(false);
      }
    };

    if (isMobileMenuOpen || isProfileMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [isMobileMenuOpen, isProfileMenuOpen]);

  const navigationLinks = [
    { label: "Site Principal", href: "https://semanadesi.com", external: true },
    { label: "Início", href: "/" },
    { label: "Ranking", href: "/ranking" },
    { label: "Admin", href: "/admin" },
  ];

  return (
    // Fundo atualizado com as cores do Design System
    <header className="sticky top-2 z-50 mx-auto w-[calc(100%-2rem)] max-w-[1328px] rounded-3xl bg-background-secondary/80 px-4 py-2 sm:px-6 lg:p-4 shadow-lg backdrop-blur-md border border-outline-secondary/30">
      <div className="flex h-full items-center justify-between">
        {/* Logo */}
        <Link
          href="https://semanadesi.com"
          target="_blank"
          className="flex items-center gap-3 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand w-[10.956rem]"
        >
          <Image 
            src="/assets/logos/logo_horizontal_dark.svg" 
            alt="Semana de Sistemas de Informação" 
            width={180} 
            height={49} 
            priority // Adicionado priority para otimizar o LCP
            className="w-full max-w-[180px] max-h-[49px] h-auto object-contain"
          />
        </Link>

        {/* Right Section: Desktop Navigation + User Area / Mobile Toggle */}
        <div className="flex items-center gap-4 lg:gap-6">
          {/* Desktop Navigation */}
          <nav className="hidden gap-6 lg:flex items-center font-aero">
            {navigationLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                className="text-base font-medium text-content-secondary transition-all duration-150 hover:text-content-white hover:bg-gradient-to-r hover:from-transparent hover:to-background-primary/50 px-2 py-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* User Area / Mobile Toggle */}
          <div className="flex items-center gap-4">
            {showUserArea && (
              <div className="hidden items-center gap-4 lg:flex" ref={profileMenuRef}>
                <div className="relative">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsProfileMenuOpen(!isProfileMenuOpen);
                    }}
                    aria-expanded={isProfileMenuOpen}
                    className="flex items-center gap-2 rounded-full border border-outline-primary bg-background-primary px-3 py-2 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand hover:border-brand-light"
                  >
                    {avatarUrl ? (
                      <Image
                        src={avatarUrl}
                        alt={userName ? `Avatar de ${userName}` : "Avatar do usuário"}
                        width={32}
                        height={32}
                        className="h-8 w-8 rounded-full object-cover"
                      />
                    ) : (
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-xs font-bold text-content-white">
                        {getInitials(userName)}
                      </div>
                    )}
                    {userName && (
                      <span className="text-sm font-medium text-content-primary max-w-[120px] truncate">{userName}</span>
                    )}
                  </button>

                  {/* Profile Dropdown */}
                  {isProfileMenuOpen && (
                    <div className="absolute right-0 top-full mt-2 w-48 rounded-xl border border-outline-primary bg-background-secondary shadow-xl overflow-hidden">
                      <button
                        onClick={handleLogout}
                        className="flex w-full items-center gap-2 px-4 py-3 text-sm text-content-secondary transition-all duration-150 hover:bg-background-primary hover:text-content-white hover:text-brand focus-visible:outline-none focus-visible:bg-background-primary"
                      >
                        <LogOut size={16} />
                        Sair da conta
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsMobileMenuOpen(!isMobileMenuOpen);
              }}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-transparent transition-all duration-150 hover:bg-background-primary focus-visible:outline-none focus-visible:border-brand focus-visible:ring-1 focus-visible:ring-brand lg:hidden"
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <X size={24} className="text-content-primary" />
              ) : (
                <Menu size={24} className="text-content-primary" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <nav ref={mobileMenuRef} className="mt-4 flex flex-col gap-2 border-t border-outline-primary/50 pt-4 pb-2 lg:hidden font-aero">
          {navigationLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              className="px-4 py-3 text-base font-medium text-content-secondary transition-all duration-150 hover:text-content-white hover:bg-background-primary rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}

          {showUserArea && (
            <>
              <div className="border-t border-outline-primary/20 my-2" />
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 rounded-lg px-4 py-3 text-base font-medium text-content-secondary transition-all duration-150 hover:text-brand-light hover:bg-background-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                <LogOut size={18} />
                Sair da conta
              </button>
            </>
          )}
        </nav>
      )}
    </header>
  );
}