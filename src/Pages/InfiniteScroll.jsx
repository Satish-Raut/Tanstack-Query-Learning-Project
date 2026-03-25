import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchUsers } from "../api/InfiniteScroll_api";
import { useEffect } from "react";
import { useInView } from "react-intersection-observer";

export const InfiniteScroll = () => {
  const {
    data,
    hasNextPage,
    fetchNextPage,
    isLoading,
    isError,
    error,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["user"],
    queryFn: fetchUsers,
    getNextPageParam: (lastPage, allPages) => {
      return lastPage.length === 10 ? allPages.length + 1 : undefined;
    },
  });

  /*
  
    const handelScroll = () => {
        const bottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 1;

        if (bottom && hasNextPage) {
        fetchNextPage();
        }
    };
  
    useEffect(() => {
      window.addEventListener("scroll", handelScroll);
      return () => window.removeEventListener("scroll", handelScroll);
    }, [hasNextPage]);


  */

  const { ref, inView } = useInView({
    threshold: 1,
  });

  useEffect(() => {
    if (inView && hasNextPage) {
      fetchNextPage();
    }
  }, [hasNextPage, fetchNextPage, inView]);


  // 🔹 Loading state
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen text-xl font-semibold">
        Loading users...
      </div>
    );
  }

  // 🔹 Error state
  if (isError) {
    return (
      <div className="flex justify-center items-center h-screen text-red-600 font-semibold">
        Error: {error.message}
      </div>
    );
  }

  return (
    <div className="p-6 bg-blue-300 border-t-transparent rounded-2xl">
      <h1 className="text-2xl font-bold text-center mb-6">
        Infinity Scroll Content
      </h1>

      <div className="flex flex-col">
        {data?.pages?.map((page, pageIndex) => (
          <ul key={pageIndex} className="w-full">
            {page.map((user) => (
              <li
                key={user.id}
                className="flex items-center gap-4 p-4 bg-gradient-to-r from-blue-100 to-blue-200 rounded-xl shadow-md transform transition-transform hover:scale-103 border-2 m-2"
              >
                <img
                  src={user.avatar_url}
                  alt={user.login}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="overflow-hidden">
                  <p className="text-lg font-semibold truncate">{user.login}</p>
                  <a
                    href={user.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 text-sm break-words hover:underline"
                  >
                    {user.html_url}
                  </a>
                </div>
              </li>
            ))}
          </ul>
        ))}
      </div>

      <div ref={ref}>
        {/* 🔹 Show loading indicator when fetching next page */}
        {isFetchingNextPage && (
          <p className="text-2xl text-center text-gray-700 font-medium mt-4">
            Loading more users...
          </p>
        )}
      </div>
    </div>
  );
};
