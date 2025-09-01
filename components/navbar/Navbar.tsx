"use client";

import { IoMenu, IoClose } from "react-icons/io5";
import { useEffect, useState } from "react";
import Link from "next/link";

const Navbar = () => {
  useEffect(() => {
    const navbar = document.querySelector("nav") as HTMLElement | null;

    if (!navbar) return;

    const handleScroll = () => {
      if (window.scrollY > 100) {
        navbar.classList.add("backdrop-blur-md", "bg-white/95");
      } else {
        navbar.classList.remove("backdrop-blur-md", "bg-white/95");
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white shadow-lg fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <div className="w-8 h-8 bg-gradient-to-r from-badmin-green to-badmin-blue rounded-lg mr-3"></div>
              <span className="text-2xl font-bold gradient-text">
                Gor Garda Juara
              </span>
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="text-gray-600 hover:text-badmin-green transition-colors"
            >
              Beranda
            </Link>
            <Link
              href="/fasilitas"
              className="text-gray-600 hover:text-badmin-green transition-colors"
            >
              Fasilitas
            </Link>
            <Link
              href="/harga"
              className="text-gray-600 hover:text-badmin-green transition-colors"
            >
              Harga
            </Link>
            <Link
              href="/kontak"
              className="text-gray-600 hover:text-badmin-green transition-colors"
            >
              Kontak
            </Link>
            <button className="bg-gradient-to-r from-badmin-green to-badmin-blue text-gray-600 border border-2 cursor-pointer px-6 py-2 rounded-full hover:shadow-lg transition-all duration-300">
              Pesan Sekarang
            </button>
          </div>
          <div className="md:hidden flex items-center">
            <button
              className="text-gray-600 hover:text-badmin-green"
              onClick={() => setOpen(!open)}
            >
              {open ? (
                <IoClose size={30} className="cursor-pointer" />
              ) : (
                <IoMenu size={30} className="cursor-pointer" />
              )}
            </button>
          </div>
        </div>
        {open && (
          <div className="md:hidden w-full bg-white border-t border-gray-200 px-4 py-2 space-y-2 mobile-menu">
            <Link
              href="/"
              className="block hover:bg-gray-100 rounded-md px-3 py-2 text-gray-600 hover:text-badmin-green"
            >
              Beranda
            </Link>
            <Link
              href="/fasilitas"
              className="block hover:bg-gray-100 rounded-md px-3 py-2 text-gray-600 hover:text-badmin-green"
            >
              Fasilitas
            </Link>
            <Link
              href="/harga"
              className="block hover:bg-gray-100 rounded-md px-3 py-2 text-gray-600 hover:text-badmin-green"
            >
              Harga
            </Link>
            <Link
              href="/kontak"
              className="block hover:bg-gray-100 rounded-md px-3 py-2 text-gray-600 hover:text-badmin-green"
            >
              Kontak
            </Link>
            <button className="w-full text-left bg-gradient-to-r from-green-500 to-blue-500 text-white px-3 py-2 rounded-lg mt-2">
              Pesan Sekarang
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
