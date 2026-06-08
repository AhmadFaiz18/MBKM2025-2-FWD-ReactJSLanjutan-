import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t bg-gray-50 dark:bg-gray-900">
      <div className="mx-auto max-w-screen-xl px-4 py-10 text-center">

        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            📚 BookSales
          </h2>
          <p className="text-sm text-gray-500 mt-2">
            Toko buku online terbaik untuk menemukan bacaan favoritmu.
          </p>
        </div>

        <ul className="flex flex-wrap justify-center gap-6 mb-6 text-gray-700 dark:text-gray-300">
          <li>
            <Link to="/" className="hover:text-indigo-600">
              Home
            </Link>
          </li>
          <li>
            <Link to="/books" className="hover:text-indigo-600">
              Books
            </Link>
          </li>
          <li>
            <Link to="/about" className="hover:text-indigo-600">
              About Us
            </Link>
          </li>
          <li>
            <Link to="/layanan" className="hover:text-indigo-600">
              Layanan
            </Link>
          </li>
        </ul>

        <div className="text-sm text-gray-500 dark:text-gray-400">
          © 2026 BookSales. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}