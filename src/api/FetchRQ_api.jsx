
import axios from "axios";
const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});

//! To fetch the data &  Make ...Pagination...
export const fetchPost = async (pageNumber) => {
  try {
    const start = (pageNumber - 1) * 3; // convert page number to _start
    const res = await api.get(`/posts?_start=${start}&_limit=3`);
    return res.status === 200 ? res.data : [];
  } catch (error) {
    console.log(error);
  }
};

//! Fetch the Individual Data
export const fetchIndPost = async (id) => {
  try {
    const res = await api.get(`/posts/${id}`);
    return res.status === 200 ? res.data : [];
  } catch (error) {
    console.log(error);
  }
};

//! mutation function to delete the post
export const deletePost = (id) => {
  return api.delete(`/posts/${id}`);
};
