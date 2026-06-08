export default function Testimonial() {
  return (
    <section className="bg-gradient-to-br from-white via-indigo-50 to-purple-50 py-20">
      <div className="max-w-screen-xl mx-auto px-4 text-center">

        <h2 className="text-4xl font-extrabold text-gray-900">
          💬 Testimoni Pembaca
        </h2>
        <p className="text-gray-500 mt-3 mb-12">
          Apa kata mereka tentang pengalaman menggunakan BookSales
        </p>

        <div className="grid md:grid-cols-3 gap-8">

          {/* CARD 1 */}
          <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition">
            <div className="text-yellow-400 mb-3">⭐⭐⭐⭐⭐</div>
            <p className="text-gray-600 mb-6">
              “Sangat membantu untuk cari buku IT dan pengembangan diri. UI-nya simple dan enak dipakai.”
            </p>
            <div className="flex items-center gap-3 justify-center">
              <img
                src="https://i.pravatar.cc/100?img=15"
                className="w-10 h-10 rounded-full"
                alt="user"
              />
              <div className="text-left">
                <div className="font-semibold">Ahmad Faiz</div>
                <div className="text-sm text-gray-500">Mahasiswa TI</div>
              </div>
            </div>
          </div>

          {/* CARD 2 (highlight) */}
          <div className="bg-white rounded-2xl shadow-xl p-6 border-2 border-indigo-300 scale-105">
            <div className="text-yellow-400 mb-3">⭐⭐⭐⭐⭐</div>
            <p className="text-gray-600 mb-6">
              “BookSales bikin saya gampang cari buku favorit. Koleksinya lengkap dan tampilannya modern banget.”
            </p>
            <div className="flex items-center gap-3 justify-center">
              <img
                src="https://i.pravatar.cc/100?img=32"
                className="w-10 h-10 rounded-full"
                alt="user"
              />
              <div className="text-left">
                <div className="font-semibold">Rizky Pratama</div>
                <div className="text-sm text-gray-500">Frontend Developer</div>
              </div>
            </div>
          </div>

          {/* CARD 3 */}
          <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition">
            <div className="text-yellow-400 mb-3">⭐⭐⭐⭐⭐</div>
            <p className="text-gray-600 mb-6">
              “Rekomendasi bukunya relevan banget. Jadi lebih hemat waktu cari bacaan.”
            </p>
            <div className="flex items-center gap-3 justify-center">
              <img
                src="https://i.pravatar.cc/100?img=47"
                className="w-10 h-10 rounded-full"
                alt="user"
              />
              <div className="text-left">
                <div className="font-semibold">Siti Nurhaliza</div>
                <div className="text-sm text-gray-500">Book Lover</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}