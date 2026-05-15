import { useEffect, useState } from "react";
import { getGenres } from "../../../_services/genres";
import { Link } from "react-router-dom";

export default function AdminGenres() {
  const [genres, setGenres] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getGenres();

        // support berbagai bentuk response
        setGenres(res?.data ?? res ?? []);
      } catch (error) {
        console.error("Failed to fetch genres:", error);
        setGenres([]);
      }
    };

    fetchData();
  }, []);

  return (
    <>
      <section className="bg-gray-50 dark:bg-gray-900 p-3 sm:p-5">
        <div className="bg-white dark:bg-gray-800 relative shadow-md sm:rounded-lg overflow-hidden">

          {/* HEADER */}
          <div className="flex flex-col md:flex-row items-center justify-between space-y-3 md:space-y-0 md:space-x-4 p-4">

            {/* SEARCH */}
            <div className="w-full md:w-1/2">
              <form className="flex items-center">
                <label htmlFor="simple-search" className="sr-only">
                  Search
                </label>

                <div className="relative w-full">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <svg
                      aria-hidden="true"
                      className="w-5 h-5 text-gray-500 dark:text-gray-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 
                        3.476l4.817 4.817a1 1 0 
                        01-1.414 1.414l-4.816-4.816A6 
                        6 0 012 8z"
                      />
                    </svg>
                  </div>

                  <input
                    type="text"
                    id="simple-search"
                    placeholder="Search genres..."
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
                    focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-10 p-2 
                    dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 
                    dark:text-white"
                  />
                </div>
              </form>
            </div>

            {/* BUTTON */}
            <div className="w-full md:w-auto flex justify-end">
              <Link
                to="/admin/genres/create"
                className="flex items-center justify-center text-white bg-indigo-700 
                hover:bg-indigo-800 focus:ring-4 focus:ring-indigo-300 
                font-medium rounded-lg text-sm px-4 py-2 
                dark:bg-indigo-600 dark:hover:bg-indigo-700"
              >
                <svg
                  className="h-3.5 w-3.5 mr-2"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M10 3a1 1 0 011 1v5h5a1 1 0 
                    110 2h-5v5a1 1 0 11-2 
                    0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
                  />
                </svg>

                Add Genre
              </Link>
            </div>
          </div>

          {/* TABLE */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">

              <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Description</th>
                  <th className="px-4 py-3">Created At</th>
                  <th className="px-4 py-3">Updated At</th>
                </tr>
              </thead>

              <tbody>

                {genres.length > 0 ? (
                  genres.map((genre) => (
                    <tr
                      key={genre.id}
                      className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                    >
                      <td className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                        {genre.name}
                      </td>

                      <td className="px-4 py-3">
                        {genre.description}
                      </td>

                      <td className="px-4 py-3">
                        {genre.created_at
                          ? new Date(genre.created_at).toLocaleString("id-ID")
                          : "-"}
                      </td>

                      <td className="px-4 py-3">
                        {genre.updated_at
                          ? new Date(genre.updated_at).toLocaleString("id-ID")
                          : "-"}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={4}
                      className="text-center py-6 text-gray-500"
                    >
                      Data tidak ditemukan
                    </td>
                  </tr>
                )}

              </tbody>
            </table>
          </div>

          {/* FOOTER */}
          <div className="flex justify-between items-center p-4 border-t dark:border-gray-700">

            <span className="text-sm text-gray-500 dark:text-gray-400">
              Total Genres:
              <span className="font-semibold text-gray-900 dark:text-white ml-1">
                {genres.length}
              </span>
            </span>
          </div>
        </div>
      </section>
    </>
  );
}