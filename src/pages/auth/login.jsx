import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login, useDecodeToken } from "../../_services/auth";

export default function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("accessToken");
  const decodeData = useDecodeToken(token);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await login(formData);

      localStorage.setItem("accessToken", response.token);
      localStorage.setItem("userInfo", JSON.stringify(response.user));

      navigate(response.user.role === "admin" ? "/admin" : "/");
    } catch (error) {
      setError(error?.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
  if (token && decodeData?.succes) {
    const user = JSON.parse(
      localStorage.getItem("userInfo")
    );

    navigate(
      user.role === "admin"
        ? "/admin"
        : "/"
    );
  }
}, [token, decodeData?.succes, navigate]);

  return (
    <section className="bg-gray-50 dark:bg-gray-900">
      <div className="flex items-center justify-center min-h-screen">
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg w-96">
          <h1 className="text-xl font-bold mb-4">Login</h1>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <input
            name="email"
            placeholder="Email"
            onChange={handleChange}
            className="w-full p-2 border mb-2"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            className="w-full p-2 border mb-2"
          />

          <button
            className="w-full bg-indigo-600 text-white p-2"
            disabled={loading}
          >
            {loading ? "Loading..." : "Login"}
          </button>

          <p className="text-sm mt-2">
            No account? <Link to="/register">Register</Link>
          </p>
        </form>
      </div>
    </section>
  );
}