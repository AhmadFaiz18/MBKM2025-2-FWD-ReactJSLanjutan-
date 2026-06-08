export default function Hero() {
  return (
    <>
      <section className="bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <div className="py-16 px-4 mx-auto max-w-screen-xl text-center lg:py-24 lg:px-12">

          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full">
            📚 Toko Buku Online Terbaik
          </div>

          <h1 className="mb-6 text-4xl font-extrabold tracking-tight leading-tight text-gray-900 md:text-5xl lg:text-6xl">
            Temukan Buku Favoritmu dengan Mudah
          </h1>

          <p className="mb-10 text-lg font-normal text-gray-600 lg:text-xl sm:px-16 xl:px-48">
            Jelajahi ribuan koleksi buku dari berbagai genre mulai dari teknologi, novel, bisnis, hingga self-development. Semua bisa kamu dapatkan dengan cepat dan mudah.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
            <a
              href="/books"
              className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition"
            >
              Mulai Belanja
            </a>

            <a
              href="/about"
              className="px-6 py-3 border border-indigo-600 text-indigo-600 rounded-lg font-medium hover:bg-indigo-50 transition"
            >
              Tentang Kami
            </a>
          </div>

          <div className="text-center">
            <span className="text-sm font-semibold text-gray-400 uppercase">
              Genre Populer
            </span>

            <div className="flex flex-wrap justify-center gap-3 mt-6">
              <span className="px-4 py-2 bg-white shadow rounded-full text-gray-600">
                Novel
              </span>
              <span className="px-4 py-2 bg-white shadow rounded-full text-gray-600">
                Teknologi
              </span>
              <span className="px-4 py-2 bg-white shadow rounded-full text-gray-600">
                Bisnis
              </span>
              <span className="px-4 py-2 bg-white shadow rounded-full text-gray-600">
                Self Development
              </span>
              <span className="px-4 py-2 bg-white shadow rounded-full text-gray-600">
                Komik
              </span>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}