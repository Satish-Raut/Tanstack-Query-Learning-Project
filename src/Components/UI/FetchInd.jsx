import { useQuery } from "@tanstack/react-query";
import { fetchIndPost } from "../../api/FetchRQ_api";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";

export const FetchInd = () => {
  const { id } = useParams();
  const [searchParam] = useSearchParams();
  const navigate = useNavigate();

  const pageNumber = searchParam.get("page") || "1";

  const { data, isError, error, isLoading } = useQuery({
    queryKey: ["post", id], // include the id in the queryKey
    queryFn: ({ queryKey }) => fetchIndPost(queryKey[1]), // get id from queryKey
    enabled: !!id, // prevents running if id is undefined/null
  });

  if (isLoading)
    return (
      <p className="text-blue-600 font-semibold text-lg animate-pulse text-center">
        Loading...
      </p>
    );

  if (isError)
    return (
      <p className="text-red-600 font-semibold text-lg bg-red-100 p-3 rounded-lg shadow-md text-center">
        Error: {error.message || "Something went wrong."}
      </p>
    );

  return (
    <div className="h-[70vh] flex flex-col items-center justify-center bg-gradient-to-r from-green-100 to-blue-100 shadow-2xl rounded-2xl relative">
      {/* Corner Borders */}
      <span className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-black rounded-tl-xl"></span>
      <span className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-black rounded-tr-2xl"></span>
      <span className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-black rounded-bl-2xl"></span>
      <span className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-black rounded-br-2xl"></span>

      <div className="p-8 max-w-2xl mx-auto bg-white rounded-xl shadow-lg relative">
        <h1 className="text-3xl font-bold text-green-600 mb-4">
          Detail Information
        </h1>
        <div className="space-y-3">
          <p className="text-gray-700">
            <span className="font-semibold">Id:</span> {data.id}
          </p>
          <p className="text-gray-900 text-xl font-semibold">{data.title}</p>
          <p className="text-gray-600">{data.body}</p>
        </div>
      </div>

      <button
        onClick={() => navigate(`/rq?page=${pageNumber}`)}
        className="mt-6 px-6 py-2 bg-gray-800 text-white rounded-lg cursor-pointer"
      >
        Go Back
      </button>
    </div>
  );
};

// 💡 The queryFn receives an object with { queryKey }, not { id }.
// 💡 So you need to extract id from queryKey.
