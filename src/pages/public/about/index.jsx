export default function About() {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4">

        {/* HERO SECTION */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800">
            About <span className="text-indigo-600">BookSales</span>
          </h1>
          <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
            Platform penjualan buku online yang membantu kamu menemukan,
            membaca, dan membeli buku favorit dengan mudah dan cepat.
          </p>
        </div>

        {/* CARD GRID */}
        <div className="grid md:grid-cols-2 gap-6">

          {/* VISION CARD */}
          <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center">
                🎯
              </div>
              <h2 className="text-xl font-semibold">Visi Kami</h2>
            </div>
            <p className="text-gray-600">
              Menjadi platform literasi digital terbaik di Indonesia dengan
              menghadirkan pengalaman membaca yang mudah, cepat, dan modern.
            </p>
          </div>

          {/* MISSION CARD */}
          <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                🚀
              </div>
              <h2 className="text-xl font-semibold">Misi Kami</h2>
            </div>
            <ul className="text-gray-600 space-y-2">
              <li>✔ Menyediakan buku berkualitas dari berbagai genre</li>
              <li>✔ Mempermudah akses literasi digital</li>
              <li>✔ Mendukung penulis lokal Indonesia</li>
            </ul>
          </div>

          {/* STORY CARD */}
          <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center">
                📖
              </div>
              <h2 className="text-xl font-semibold">Cerita Kami</h2>
            </div>
            <p className="text-gray-600 leading-relaxed">
              BookSales dibuat untuk menjawab kebutuhan pembaca modern yang
              ingin mendapatkan buku tanpa batasan waktu dan tempat. Kami percaya
              bahwa membaca adalah jendela dunia, dan teknologi harus
              mempermudah akses ke jendela tersebut.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}