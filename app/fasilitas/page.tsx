const FasilitasPage = () => {
  return (
    <div className="w-full bg-gray-50 min-h-screen py-20 mx-auto">
      <section id="fasilitas" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Fasilitas Terbaik
            </h2>
            <p className="text-xl text-gray-600">
              Dilengkapi dengan fasilitas modern untuk pengalaman bermain yang
              optimal
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg card-hover">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-xl flex items-center justify-center text-white text-2xl mb-6">
                🏸
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">
                Lapangan Premium
              </h3>
              <p className="text-gray-600">
                12 lapangan dengan standar internasional, lantai kayu
                berkualitas tinggi dan pencahayaan optimal
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg card-hover">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center text-white text-2xl mb-6">
                🏢
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">
                Ruang Istirahat
              </h3>
              <p className="text-gray-600">
                Ruang istirahat ber-AC dengan kursi yang nyaman dan WiFi gratis
                untuk relaksasi
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg card-hover">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-white text-2xl mb-6">
                🚿
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">
                Kamar Mandi
              </h3>
              <p className="text-gray-600">
                Kamar mandi bersih dengan shower air hangat dan loker untuk
                menyimpan barang
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg card-hover">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center text-white text-2xl mb-6">
                🏪
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">
                Kantin
              </h3>
              <p className="text-gray-600">
                Kantin dengan berbagai makanan dan minuman segar untuk
                mengembalikan energi
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg card-hover">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-500 rounded-xl flex items-center justify-center text-white text-2xl mb-6">
                🚗
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">
                Parkir Luas
              </h3>
              <p className="text-gray-600">
                Area parkir yang luas dan aman untuk mobil dan motor dengan
                penjagaan 24 jam
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg card-hover">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-green-500 rounded-xl flex items-center justify-center text-white text-2xl mb-6">
                📱
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">
                Booking Online
              </h3>
              <p className="text-gray-600">
                Sistem pemesanan online yang mudah dan cepat melalui website
                atau aplikasi mobile
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FasilitasPage;
