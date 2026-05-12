"use client";

import Image from "next/image";
import Link from "next/link";
import { SocialMediaLogos } from "./social-media-logos";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full border-t border-zinc-800 flex items-center justify-center bg-transparent text-white">
      <div className="flex flex-col items-center justify-between px-4 py-16 w-full max-w-[1328px] gap-12 lg:grid lg:grid-cols-5 lg:gap-0 lg:py-16 text-sm">
        
        {/* Logo Section */}
        <div className="flex flex-col items-center justify-center h-full lg:col-span-1">
          <Image
            src="/assets/logos/logo_principal-dark.svg"
            alt="Semana de Sistemas de Informação"
            width={176}
            height={136}
            className="w-40 md:w-48 lg:max-w-[176px] lg:max-h-[136px] h-auto object-contain"
          />
        </div>

        {/* Mobile Back To Top */}
        <button 
          onClick={scrollToTop}
          className="lg:hidden flex items-center gap-2 justify-center px-6 py-2 bg-[#9638FF] hover:bg-purple-600 rounded-full transition-colors"
        >
          Voltar ao topo
          <Image src="/assets/icons/arrow-up.svg" alt="Up" width={16} height={16} />
        </button>

        {/* Links Section */}
        <div className="flex flex-col w-full h-full justify-center transition-all duration-150 lg:col-span-3 lg:justify-center lg:gap-8 items-center">
          <ul className="flex flex-row flex-wrap justify-center gap-6 lg:gap-10">
            <li>
              <Link href="/" className="hover:text-purple-400 transition-colors">
                Início
              </Link>
            </li>
            <li>
              <Link href="/sobre" className="hover:text-purple-400 transition-colors">
                Admin
              </Link>
            </li>
            <li>
              <Link href="https://semanadesi.com" target="_blank" className="hover:text-purple-400 transition-colors">
                Site Principal
              </Link>
            </li>
          </ul>

          {/* Made with (Desktop) */}
          <div className="hidden lg:flex gap-2 w-full items-center justify-center text-zinc-300">
            <p className="text-base">Made with</p>
            <Image src="/assets/icons/code.svg" alt="Ícone Programação" width={24} height={24} />
            <p className="text-base">and</p>
            <Image src="/assets/icons/coffee.svg" alt="Ícone Café" width={24} height={24} />
          </div>
        </div>

        {/* Social & Desktop Back to Top */}
        <div className="flex flex-col gap-12 w-full h-full justify-between items-center lg:col-span-1 lg:justify-center">
          <button 
            onClick={scrollToTop}
            className="hidden lg:flex p-4 bg-[#9638FF] hover:bg-purple-600 rounded-full transition-colors cursor-pointer"
            aria-label="Voltar ao topo"
          >
            <Image src="/assets/icons/arrow-up.svg" alt="Up" width={24} height={24} />
          </button>
          
          <div className="flex items-center justify-center w-full">
            <SocialMediaLogos />
          </div>
        </div>
        
        {/* Made with (Mobile) */}
        <div className="flex gap-2 w-full items-center justify-center lg:hidden text-zinc-300">
          <p className="text-base">Made with</p>
          <Image src="/assets/icons/code.svg" alt="Ícone Programação" width={24} height={24} />
          <p className="text-base">and</p>
          <Image src="/assets/icons/coffee.svg" alt="Ícone Café" width={24} height={24} />
        </div>
      </div>
    </footer>
  );
}
