import { NavLink, useSearchParams } from "react-router-dom";
import { deletePost, fetchPost } from "../api/FetchRQ_api";
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useEffect, useState } from "react";

export const FetchRQ = () => {
  
  const [searchParams, setSearchParams] = useSearchParams();
  // console.log(searchParams);
  const initialPage = parseInt(searchParams.get("page") || "1", 10);
  // console.log("Page = ", initialPage);

  const [pageNumber, setPageNumber] = useState(initialPage);
  const queryClint = useQueryClient();

   useEffect(() => {
    setSearchParams({ page: pageNumber.toString() });
  }, [pageNumber, setSearchParams]);

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["posts", pageNumber], // acts like useState
    queryFn: ({ queryKey }) => fetchPost(queryKey[1]), // acts like useEffect
    placeholderData: keepPreviousData,
    // gcTime: 10000,       //  The data will garbage collected after 10 sec.
    // staleTime: 10000,       //  The fetched data is fresh for 10 sec.
    // refetchInterval: 1000, // After every one second the data is fetched again
    // refetchIntervalInBackground: true,
  });

  //? mutation function to delete the post
  const deleteMutation = useMutation({
    mutationFn: (id) => deletePost(id),   // This will delete the post from the api but can't show on the UI
    onSuccess: (data, id) => {    
      queryClint.setQueryData(["posts", pageNumber], (data) => {    // This helps to show on the UI that the post is deleted and removed from the UI
        return data?.filter((post) => {
          return post.id !== id;
        });
      });
    },
  });

  if (isError)
    return (
      <p className="bg-red-900 text-red-200 border border-red-700 rounded-lg p-4 my-4 text-center">
        Error: {error.message || "Something Went wrong."}
      </p>
    );

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] bg-green-50 rounded-xl shadow-xl/30 p-10">
      <h1 className="text-4xl font-bold text-green-600">FetchRQ Page</h1>
      <p className="text-gray-700 mt-3 text-lg max-w-xl">
        This page uses <span className="font-semibold">TanStack Query</span>,
        which provides automatic{" "}
        <span className="italic">
          caching, refetching, and background updates
        </span>
        .
      </p>

      {/* Loading and Post Cards */}
      <div className="mt-8 w-full max-w-3xl">
        {isLoading ? (
          <p className="text-center text-2xl font-bold text-gray-600 animate-pulse">
            Loading...
          </p>
        ) : (
          <ul className="space-y-6">
            {data?.map(({ id, title, body }) => (
              <li
                key={id}
                className="block p-6 bg-white rounded-2xl shadow-md hover:shadow-xl hover:scale-[1.02] transition-all duration-300 border border-gray-200"
              >
                {/* 💡 changed: pass pageNumber in query param */}
                <NavLink to={`/rq/${id}?page=${pageNumber}`}>
                  <p className="text-sm text-gray-400 mb-2">#{id}</p>
                  <p className="text-xl font-semibold text-gray-900">{title}</p>
                  <p className="text-gray-600 mt-2 line-clamp-2">{body}</p>
                </NavLink>

                {/* Delete Button */}
                <button
                  onClick={() => deleteMutation.mutate(id)}
                  className="px-4 py-2 mt-3 bg-red-500 text-white font-semibold rounded-lg shadow-md 
               hover:bg-red-600 transition-all duration-300 cursor-pointer"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-center space-x-6 mt-8">
        <button
          onClick={() => setPageNumber((prev) => Math.max(prev - 1, 1))}
          disabled={pageNumber === 1}
          className="px-4 py-2 bg-green-500 text-white font-semibold rounded-lg shadow-md 
               hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed 
               transition-all duration-300 cursor-pointer"
        >
          Prev
        </button>

        <h2 className="font-semibold text-2xl">{pageNumber}</h2>

        <button
          onClick={() => setPageNumber((next) => next + 1)}
          className="px-4 py-2 bg-green-500 text-white font-semibold rounded-lg shadow-md 
               hover:bg-green-600 transition-all duration-300 cursor-pointer"
        >
          Next
        </button>
      </div>
    </div>
  );
};
