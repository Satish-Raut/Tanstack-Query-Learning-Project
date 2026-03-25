import { useEffect, useState } from "react";
import { fetchOldPost } from "../api/FetchOld_api";

export const FetchOld = () => {
  const [post, setPost] = useState([]);
  const [loading, setLoading] = useState(true);

  const getPostData = async () => {
    try {
      const res = await fetchOldPost();
      // console.log(res.data);

      if (res.status === 200) {
        setPost(res.data);
      }
    } catch (error) {
      console.log(error);
      return [];
    }
    setLoading(false);
  };

  useEffect(() => {
    getPostData();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] bg-red-50 rounded-xl shadow-xl/30 p-10">
      <h1 className="text-4xl font-bold text-red-600 ">FetchOld Page</h1>
      <p className="text-gray-700 mt-3 text-lg max-w-xl">
        This page uses the{" "}
        <span className="font-semibold">traditional fetch API</span>. You need
        to handle <span className="italic">loading, error, and caching</span>{" "}
        manually.
      </p>

      <div className="mt-8 w-full max-w-3xl">
        {loading ? (
          <p className="text-center text-2xl font-bold text-gray-600 animate-pulse">
            Loading...
          </p>
        ) : (
          <ul className="space-y-6">
            {post?.map((curPost) => {
              const { id, title, body } = curPost;
              return (
                <li
                  key={id}
                  className="p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300"
                >
                  <p className="text-xl font-semibold text-gray-900">{title}</p>
                  <p className="text-gray-600 mt-2">{body}</p>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
};
