import { useState } from "react";

export default function Layanan() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSuccess("Pesan berhasil dikirim ke admin 🚀");

      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-12 px-4">
      
      {/* HEADER */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-900">
          📩 Contact Admin
        </h1>
        <p className="text-gray-500 mt-2">
          Kirim pesan, saran, atau laporan langsung ke tim BookSales
        </p>
      </div>

      {/* CONTAINER */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">

        {/* LEFT CARD */}
        <div className="bg-indigo-600 text-white p-8 rounded-2xl shadow-xl">
          <h2 className="text-2xl font-bold mb-4">💡 Kenapa Hubungi Kami?</h2>

          <p className="text-sm opacity-90 mb-6">
            Kami siap membantu kamu kapan saja untuk masalah buku, order, atau akun.
          </p>

          <div className="space-y-3 text-sm">
            <div className="bg-white/10 p-3 rounded-lg">📚 Rekomendasi Buku</div>
            <div className="bg-white/10 p-3 rounded-lg">🛒 Masalah Pesanan</div>
            <div className="bg-white/10 p-3 rounded-lg">💳 Pembayaran</div>
            <div className="bg-white/10 p-3 rounded-lg">👤 Akun & Login</div>
          </div>

          <div className="mt-8 text-xs opacity-80">
            📧 support@booksales.com <br />
            📍 Indonesia
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="bg-white p-8 rounded-2xl shadow-xl border">

          {success && (
            <div className="mb-4 bg-green-100 text-green-700 px-4 py-2 rounded-lg">
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">

            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Nama kamu"
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none"
              required
            />

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email kamu"
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none"
              required
            />

            <input
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="Subject pesan"
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none"
              required
            />

            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows="5"
              placeholder="Tulis pesan kamu..."
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none"
              required
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-medium transition"
            >
              {loading ? "Mengirim..." : "Kirim Pesan 🚀"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}