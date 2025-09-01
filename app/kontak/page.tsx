const ContactPage = () => {
  return (
    <div className="w-full bg-gray-900 min-h-screen py-20 mx-auto">
      <section id="kontak" className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl font-bold mb-8">Hubungi Kami</h2>
              <div className="space-y-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-green-500  rounded-lg flex items-center justify-center mr-4">
                    📍
                  </div>
                  <div>
                    <div className="font-semibold">Alamat</div>
                    <div className="text-gray-300">
                      Jl. Raya Bekasi No. 123, Bekasi Barat, Jawa Barat
                    </div>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mr-4">
                    📞
                  </div>
                  <div>
                    <div className="font-semibold">Telepon</div>
                    <div className="text-gray-300">+62 21 8888 9999</div>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center mr-4">
                    📧
                  </div>
                  <div>
                    <div className="font-semibold">Email</div>
                    <div className="text-gray-300">info@badminclub.com</div>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mr-4">
                    🕒
                  </div>
                  <div>
                    <div className="font-semibold">Jam Operasional</div>
                    <div className="text-gray-300">
                      Senin - Minggu: 06:00 - 23:00 WIB
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex space-x-4 mt-8">
                <a
                  href="#"
                  className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center hover:bg-green-600 transition-colors"
                >
                  <span className="text-xl">📘</span>
                </a>
                <a
                  href="#"
                  className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors"
                >
                  <span className="text-xl">📷</span>
                </a>
                <a
                  href="#"
                  className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center hover:bg-green-600 transition-colors"
                >
                  <span className="text-xl">💬</span>
                </a>
              </div>
            </div>

            <div className="bg-gray-800 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-6">Kirim Pesan</h3>
              <form className="space-y-4">
                <div>
                  <input
                    type="text"
                    placeholder="Nama Anda"
                    className="w-full p-4 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-gree-500  focus:border-transparent outline-none transition-all"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Email Anda"
                    className="w-full p-4 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-gree-500  focus:border-transparent outline-none transition-all"
                  />
                </div>
                <div>
                  <textarea
                    placeholder="Pesan Anda"
                    rows={4}
                    className="w-full p-4 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-gree-500  focus:border-transparent outline-none transition-all resize-none"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-green-500  to-blue-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
                >
                  Kirim Pesan
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
