import "@/app/globals.css";
import Link from "next/link";

const footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <div className="hero-bg w-8 h-8 bg-gradient-to-r from-badmin-green to-badmin-blue rounded-lg mr-3"></div>
              <span className="text-2xl font-bold gradient-text">
                Gor Garda Juara
              </span>
            </div>
            <p className="text-gray-400 mb-4">
              Tempat terbaik untuk bermain badminton dengan fasilitas premium
              dan pelayanan terbaik di Bekasi.
            </p>
            <div className="flex space-x-3">
              <div className="hero-bg w-8  h-8 bg-badmin-green rounded-full flex items-center justify-center text-sm">
                📘
              </div>
              <div className="hero-bg w-8  h-8 bg-badmin-blue rounded-full flex items-center justify-center text-sm">
                📷
              </div>
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-sm">
                💬
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Menu Utama</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-gray-400 hover:text-badmin-green transition-colors"
                >
                  Beranda
                </Link>
              </li>
              <li>
                <Link
                  href="/fasilitas"
                  className="text-gray-400 hover:text-badmin-green transition-colors"
                >
                  Fasilitas
                </Link>
              </li>
              <li>
                <Link
                  href="/harga"
                  className="text-gray-400 hover:text-badmin-green transition-colors"
                >
                  Harga
                </Link>
              </li>
              <li>
                <Link
                  href="#booking"
                  className="text-gray-400 hover:text-badmin-green transition-colors"
                >
                  Booking
                </Link>
              </li>
              <li>
                <Link
                  href="/kontak"
                  className="text-gray-400 hover:text-badmin-green transition-colors"
                >
                  Kontak
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Layanan</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="#"
                  className="text-gray-400 hover:text-badmin-green transition-colors"
                >
                  Penyewaan Raket
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-gray-400 hover:text-badmin-green transition-colors"
                >
                  Shuttle Cock
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-gray-400 hover:text-badmin-green transition-colors"
                >
                  Pelatihan
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-gray-400 hover:text-badmin-green transition-colors"
                >
                  Tournament
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-gray-400 hover:text-badmin-green transition-colors"
                >
                  Membership
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Kontak Info</h4>
            <ul className="space-y-2 text-gray-400">
              <li>📍 Jl. Raya Bekasi No. 123</li>
              <li>📞 +62 21 8888 9999</li>
              <li>📧 info@badminclub.com</li>
              <li>🕒 06:00 - 23:00 WIB</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 Gor Garda Juara. All rights reserved. | Made with ❤️ in
            Jakarta
          </p>
        </div>
      </div>
    </footer>
  );
};

export default footer;
