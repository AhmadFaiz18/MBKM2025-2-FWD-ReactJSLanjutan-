import {API} from "../_api"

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

export const showAuthors = async (id) =>{
   try {
     const {data} = await API.get(`/authors/${id}`)
     return data.data
   } catch (error) {
     console.log(error);
     throw error
   }
}

export const updateAuthors = async (id, data) => { 
    try {
        const response = await API.post(`/authors/${id}`, data)
        return response.data
    } catch (error) {
        console.log(error);
        throw error
    }
}

export const deleteAuthors = async (id) => { 
    try {
        await API.delete(`/authors/${id}`)
    } catch (error) {
        console.log(error);
        throw error
    }
}