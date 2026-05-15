import API from "../_api"

export const getAuthors = async () => {
    const {data} = await API.get("/authors")
    return data.data;
};

export const createAuthor = async (data) => {
  const response = await API.post("/authors", data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};