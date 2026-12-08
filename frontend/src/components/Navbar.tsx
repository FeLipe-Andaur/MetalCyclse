"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const enlaces = [
  { href: "/", nombre: "Inicio" },
  { href: "/#categorias", nombre: "Categorías" },
  { href: "/catalogo", nombre: "Motocicletas" },
  { href: "#contacto", nombre: "Contacto" },
];
export function Navbar() {
  const [abierto, setAbierto] = useState(false);
  const ruta = usePathname();
  const links = enlaces.map((enlace) => (
    <Link
      key={enlace.nombre}
      href={enlace.href}
      onClick={() => setAbierto(false)}
      aria-current={ruta === enlace.href ? "page" : undefined}
      className="tw:inline-flex tw:items-center tw:min-h-12 tw:px-1 tw:border-b-2 tw:border-solid tw:border-transparent tw:text-sm tw:text-slate-300 tw:hover:text-white tw:aria-[current=page]:border-red-400"
    >
      {enlace.nombre}
    </Link>
  ));
  return (
    <header className="tw:mx-auto tw:w-[92%] tw:max-w-[1320px] tw:mt-5 tw:bg-[#111a23] tw:border tw:border-solid tw:border-white/15 tw:rounded-md tw:shadow-xl">
      <div className="tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-4 tw:p-5">
        <Link
          href="/"
          aria-label="MetalCyclse, inicio"
          className="tw:inline-flex tw:items-center tw:gap-2 tw:min-[900px]:gap-3"
        >
          <Image
            src="/assets/Logo.png"
            alt=""
            width={56}
            height={56}
            className="tw:size-12 tw:min-[900px]:size-14"
            unoptimized
          />
          <span className="tw:text-xl tw:min-[900px]:text-2xl tw:font-bold">
            MetalCyclse
            <small className="tw:block tw:text-[9px] tw:tracking-[0.3em] tw:font-medium tw:text-slate-300">
              MOTOCICLETAS
            </small>
          </span>
        </Link>
        <nav
          aria-label="Navegación principal"
          className="tw:hidden tw:min-[900px]:flex tw:gap-7"
        >
          {links}
        </nav>
        <Link
          href="/catalogo"
          className="primary tw:hidden! tw:min-[1100px]:inline-flex!"
        >
          Ver motocicletas
        </Link>
        <button
          type="button"
          aria-expanded={abierto}
          aria-controls="navegacion-movil"
          onClick={() => setAbierto(!abierto)}
          className="tw:flex tw:items-center tw:gap-2 tw:bg-transparent tw:text-white tw:border tw:border-solid tw:border-white/30 tw:px-3 tw:rounded tw:min-[900px]:hidden"
        >
          {abierto ? (
            <X size={18} aria-hidden="true" />
          ) : (
            <Menu size={18} aria-hidden="true" />
          )}{" "}
          Menú
        </button>
      </div>
      <nav
        id="navegacion-movil"
        aria-label="Navegación móvil"
        hidden={!abierto}
        className="tw:grid tw:grid-cols-2 tw:gap-x-5 tw:p-4 tw:border-t tw:border-solid tw:border-white/15 tw:min-[900px]:hidden"
      >
        {links}
      </nav>
    </header>
  );
}
