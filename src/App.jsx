import { BrowserRouter, Route, Routes } from "react-router-dom";

import Home from "./pages/public";
import Books from "./pages/public/books";
import PublicLayout from "./layout/public";

import Login from "./pages/auth/login";
import Register from "./pages/auth/register";

import AdminLayout from "./layout/admin";

import Dashboard from "./pages/admin";

import AdminBooks from "./pages/admin/books";
import BookCreate from "./pages/admin/books/create";
import BookEdit from "./pages/admin/books/edit";

import AdminGenres from "./pages/admin/genres";
import GenreCreate from "./pages/admin/genres/create";
import GenreEdit from "./pages/admin/genres/edit";

import AdminAuthors from "./pages/admin/authors";
import AuthorCreate from "./pages/admin/authors/create";
import AuthorEdit from "./pages/admin/authors/edit";

import ShowBook from "./pages/public/books/show";

import About from "./pages/public/about";
import Layanan from "./pages/public/layanan";

import ProtectedRoute from "./routes/ProtectedRoute";
import AdminRoute from "./routes/AdminRoute";
import GuestRoute from "./routes/GuestRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* PUBLIC ROUTES */}
        <Route element={<PublicLayout />}>
          <Route index element={<Home />} />

          <Route path="books">
            <Route index element={<Books />} />
            <Route path="show/:id" element={<ShowBook />} />
          </Route>

          <Route path="about" element={<About />} />
          <Route path="layanan" element={<Layanan />} />
        </Route>

        {/* LOGIN & REGISTER */}
        <Route element={<GuestRoute />}>
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
        </Route>

        {/* ADMIN ONLY */}
        <Route element={<ProtectedRoute />}>
          <Route element={<AdminRoute />}>
            <Route path="admin" element={<AdminLayout />}>
              <Route index element={<Dashboard />} />

              <Route path="books">
                <Route index element={<AdminBooks />} />
                <Route path="create" element={<BookCreate />} />
                <Route path="edit/:id" element={<BookEdit />} />
              </Route>

              <Route path="genres">
                <Route index element={<AdminGenres />} />
                <Route path="create" element={<GenreCreate />} />
                <Route path="edit/:id" element={<GenreEdit />} />
              </Route>

              <Route path="authors">
                <Route index element={<AdminAuthors />} />
                <Route path="create" element={<AuthorCreate />} />
                <Route path="edit/:id" element={<AuthorEdit />} />
              </Route>
            </Route>
          </Route>
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
