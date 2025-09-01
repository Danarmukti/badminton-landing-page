import Image from "next/image";
const hero = () => {
  return (
    <div>
      <section id="home" className="hero-bg pt-56 pb-36 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Pesan Lapangan <br />
                <span className="text-yellow-300">Badminton</span> <br />
                Dengan Mudah
              </h1>
              <p className="text-xl mb-8 text-blue-100">
                Nikmati pengalaman bermain badminton terbaik dengan fasilitas
                modern dan sistem pemesanan yang praktis
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  // onclick={() => scrollToBooking()}
                  className="glass-effect text-white px-8 py-4 rounded-full font-semibold text-gray-900 hover:bg-white hover:text-badmin-blue transition-all duration-300 transform hover:scale-105"
                >
                  🏸 Pesan Lapangan
                </button>
                <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-gray-900 hover:bg-white hover:text-badmin-blue transition-all duration-300">
                  📱 Lihat Fasilitas
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="animate-float">
                <div className="w-[500px] h-[500px] relative bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto">
                  <Image
                    src="/hero-bg.png"
                    alt="Hero Image"
                    width={400}
                    height={400}
                    className="absolute object-cover rounded-full aspect-square w-full h-full p-5"
                  />
                </div>
              </div>
              <div className="absolute top-10 -left-10 w-20 h-20 bg-yellow-300 rounded-full opacity-60 animate-pulse"></div>
              <div className="absolute bottom-10 -right-10 w-16 h-16 bg-white rounded-full opacity-40 animate-ping"></div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-amber-500 mb-2">12</div>
              <div className="text-gray-600">Lapangan Premium</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-500 mb-2">500+</div>
              <div className="text-gray-600">Member Aktif</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">24/7</div>
              <div className="text-gray-600">Operasional</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">4.9</div>
              <div className="text-gray-600">Rating Pengguna</div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Kata Mereka
            </h2>
            <p className="text-xl text-gray-600">
              Pengalaman para pemain badminton di BadminClub
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-green-50 p-8 rounded-2xl shadow-lg">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
                  A
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Ahmad Rizky</div>
                  <div className="text-gray-600 text-sm">Member sejak 2023</div>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "Lapangannya bagus banget, bersih, dan fasilitasnya lengkap.
                Sistem bookingnya juga mudah. Recommended!"
              </p>
              <div className="flex text-yellow-400 mt-4">⭐⭐⭐⭐⭐</div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-blue-50 p-8 rounded-2xl shadow-lg">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold mr-4">
                  S
                </div>
                <div>
                  <div className="font-semibold text-gray-900">
                    Sari Wulandari
                  </div>
                  <div className="text-gray-600 text-sm">Member sejak 2022</div>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "Tempatnya strategis, parkir luas, dan kantinnya enak. Sudah
                jadi langganan keluarga untuk main badminton."
              </p>
              <div className="flex text-yellow-400 mt-4">⭐⭐⭐⭐⭐</div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-2xl shadow-lg">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold mr-4">
                  D
                </div>
                <div>
                  <div className="font-semibold text-gray-900">
                    Doni Pratama
                  </div>
                  <div className="text-gray-600 text-sm">Member sejak 2024</div>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "Pelayanannya excellent, lapangan selalu bersih, dan harganya
                reasonable. 5 bintang!"
              </p>
              <div className="flex text-yellow-400 mt-4">⭐⭐⭐⭐⭐</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default hero;
