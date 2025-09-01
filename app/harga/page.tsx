const HargaPage = () => {
  return (
    <div className="w-full bg-white min-h-screen py-20 mx-auto">
      <section id="harga" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Paket Harga
            </h2>
            <p className="text-xl text-gray-600">
              Pilih paket yang sesuai dengan kebutuhan Anda
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-8 rounded-2xl shadow-lg card-hover">
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-4 text-gray-900">
                  Reguler
                </h3>
                <div className="text-4xl font-bold text-green-500 mb-2">
                  Rp 50.000
                </div>
                <div className="text-gray-900 mb-6">per jam</div>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    <span className="text-gray-900">Lapangan standar</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    <span className="text-gray-900">Pencahayaan LED</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    <span className="text-gray-900">AC tersedia</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    <span className="text-gray-900">Parkir gratis</span>
                  </li>
                </ul>
                <button className="w-full bg-green-500 text-white py-3 rounded-full font-semibold hover:bg-green-600 transition-colors">
                  Pilih Paket
                </button>
              </div>
            </div>

            <div className="bg-gradient-to-b from-blue-500 to-green-500 p-8 rounded-2xl shadow-xl card-hover text-white relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-yellow-400 text-gray-800 px-4 py-1 rounded-full text-sm font-semibold">
                  POPULER
                </span>
              </div>
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-4">Premium</h3>
                <div className="text-4xl font-bold mb-2">Rp 75.000</div>
                <div className="text-blue-100 mb-6">per jam</div>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center">
                    <span className="text-yellow-300 mr-2">✓</span>
                    <span>Lapangan premium</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-yellow-300 mr-2">✓</span>
                    <span>Sound system</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-yellow-300 mr-2">✓</span>
                    <span>Minuman gratis</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-yellow-300 mr-2">✓</span>
                    <span>Handuk tersedia</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-yellow-300 mr-2">✓</span>
                    <span>Priority booking</span>
                  </li>
                </ul>
                <button className="w-full text-gray-900 bg-white text-blue py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">
                  Pilih Paket
                </button>
              </div>
            </div>
            <div className="bg-gray-800 p-8 rounded-2xl shadow-lg card-hover text-white">
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-4">VIP</h3>
                <div className="text-4xl font-bold text-yellow-400 mb-2">
                  Rp 100.000
                </div>
                <div className="text-gray-300 mb-6">per jam</div>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center">
                    <span className="text-yellow-400 mr-2">✓</span>
                    <span>Lapangan VIP eksklusif</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-yellow-400 mr-2">✓</span>
                    <span>Personal trainer</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-yellow-400 mr-2">✓</span>
                    <span>Snack & drinks</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-yellow-400 mr-2">✓</span>
                    <span>Ruang ganti pribadi</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-yellow-400 mr-2">✓</span>
                    <span>Shuttle gratis</span>
                  </li>
                </ul>
                <button className="w-full bg-gradient-to-r from-yellow-400 to-orange-400 text-gray-800 py-3 rounded-full font-semibold hover:from-yellow-500 hover:to-orange-500 transition-all">
                  Pilih Paket
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HargaPage;
