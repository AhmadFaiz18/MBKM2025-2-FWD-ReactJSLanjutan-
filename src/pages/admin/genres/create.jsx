import { useState } from "react";
import { createGenre } from "../../../_services/genres";
import { useNavigate } from "react-router-dom";

export default function GenreCreate() {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createGenre(formData);
      navigate("/admin/genres");
    } catch (error) {
      console.log(error);
      alert("Error creating genre");
    }
  };

  return (
    <>
      <section className="bg-white dark:bg-gray-900">
        <div className="max-w-2xl px-4 py-8 mx-auto lg:py-16">

          {/* TITLE */}
          <h2 className="mb-1 text-xl font-bold text-gray-900 dark:text-white">
            Create New Genre
          </h2>

          <p className="mb-6 text-sm text-gray-500 dark:text-gray-400">
            Add a new genre to your library collection
          </p>

          {/* FORM */}
          <form onSubmit={handleSubmit}>
            <div className="grid gap-4 mb-6 sm:grid-cols-2 sm:gap-6">

              {/* GENRE NAME */}
              <div className="sm:col-span-2">
                <label
                  htmlFor="name"
                  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                >
                  Genre Name
                </label>

                <input
                  type="text"
                  name="name"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Example: Fiction"
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
                  focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5 
                  dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 
                  dark:text-white dark:focus:ring-indigo-500 dark:focus:border-indigo-500"
                  required
                />
              </div>

              {/* DESCRIPTION */}
              <div className="sm:col-span-2">
                <label
                  htmlFor="description"
                  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                >
                  Description
                </label>

                <textarea
                  id="description"
                  name="description"
                  rows="6"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Write genre description here..."
                  className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg 
                  border border-gray-300 focus:ring-indigo-500 focus:border-indigo-500 
                  dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 
                  dark:text-white dark:focus:ring-indigo-500 dark:focus:border-indigo-500"
                  required
                />
              </div>
            </div>

            {/* BUTTON */}
            <div className="flex items-center space-x-4">

              <button
                type="submit"
                className="text-white bg-indigo-700 hover:bg-indigo-800 
                focus:ring-4 focus:outline-none focus:ring-indigo-300 
                font-medium rounded-lg text-sm px-5 py-2.5 text-center 
                dark:bg-indigo-600 dark:hover:bg-indigo-700 
                dark:focus:ring-indigo-800"
              >
                Create Genre
              </button>

              <button
                type="button"
                onClick={() => navigate("/admin/genres")}
                className="text-gray-600 inline-flex items-center hover:text-white 
                border border-gray-600 hover:bg-gray-600 focus:ring-4 
                focus:outline-none focus:ring-gray-300 font-medium rounded-lg 
                text-sm px-5 py-2.5 text-center dark:border-gray-500 
                dark:text-gray-400 dark:hover:text-white 
                dark:hover:bg-gray-600 dark:focus:ring-gray-900"
              >
                Cancel
              </button>

            </div>
          </form>
        </div>
      </section>
    </>
  );
}