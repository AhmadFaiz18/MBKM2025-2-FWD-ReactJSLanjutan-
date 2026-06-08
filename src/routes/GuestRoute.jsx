import { Navigate, Outlet } from "react-router-dom";

export default function GuestRoute() {
  const token = localStorage.getItem("accessToken");

  if (token) {
    const user = JSON.parse(
      localStorage.getItem("userInfo") || "{}"
    );

    return (
      <Navigate
        to={user.role === "admin" ? "/admin" : "/"}
        replace
      />
    );
  }

  return <Outlet />;
}