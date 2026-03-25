import axios from "axios";

const GITHUB_TOKEN = import.meta.env.VITE_GITHUB_TOKEN;

export const fetchUsers = async ({ pageParam = 1 }) => {
  const res = await axios.get(
    `https://api.github.com/users?per_page=10&page=${pageParam}`,
    {
      headers: {
        Authorization: `Bearer ${GITHUB_TOKEN}`,
      },
    }
  );

  return res.data;
};
