import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const token = localStorage.getItem("accessToken");

  let userInfo = null;
  try {
    userInfo = JSON.parse(localStorage.getItem("userInfo"));
  } catch {
    userInfo = null;
  }

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("userInfo");

    navigate("/login");
    window.location.reload();
  };

  return (
    <header>
      <nav className="bg-gray-900 px-4 lg:px-6 py-3">
        <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl">

          {/* LOGO */}
          <Link to={"/"} className="flex items-center gap-2 text-white">
            <span className="text-2xl">📚</span>
            <span className="text-xl font-semibold">BookSales</span>
          </Link>

          {/* MENU LINKS */}
          <div className="hidden lg:flex lg:items-center lg:space-x-6 text-white">
            <Link to={"/"} className="hover:text-indigo-400">Home</Link>
            <Link to={"books"} className="hover:text-indigo-400">Book</Link>
            <Link to={"about"} className="hover:text-indigo-400">About Us</Link>
            <Link to={"layanan"} className="hover:text-indigo-400">Layanan</Link>
          </div>

          {/* AUTH SECTION */}
          <div className="flex items-center lg:space-x-4 text-white">

            {token && userInfo ? (
              <>
                <span className="mr-3">{userInfo.name}</span>

                <button
                  onClick={handleLogout}
                  className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded text-white"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to={"login"} className="mr-3 hover:text-indigo-400">
                  Login
                </Link>
                <Link
                  to={"register"}
                  className="bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded"
                >
                  Register
                </Link>
              </>
            )}

          </div>
        </div>
      </nav>
    </header>
  );
}