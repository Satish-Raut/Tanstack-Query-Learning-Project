import { NavLink } from "react-router-dom";
import { SiReactquery } from "react-icons/si";

export const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] bg-gradient-to-r from-blue-50 to-blue-100 text-center rounded-xl shadow-xl/30 p-10 ">
      <h1 className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-2xl sm:text-4xl md:text-5xl font-extrabold text-blue-700 drop-shadow-sm text-center px-4">
        Welcome to <span className="text-pink-600">TanStack / React Query</span>
        <SiReactquery
          className="text-pink-500 animate-bounce drop-shadow-md"
          size={55}
        />
      </h1>

      <p className="text-gray-700 mt-4 text-lg max-w-2xl">
        A modern React application styled with TailwindCSS. Navigate between
        pages to explore{" "}
        <span className="font-semibold">traditional fetch </span>
        and <span className="font-semibold">TanStack Query</span> examples.
      </p>

      <div className="mt-10 w-full max-w-2xl bg-white rounded-2xl shadow-lg p-6 text-left">
        <h1 className="text-2xl font-bold text-blue-700 mb-4 border-b pb-2">
          This Practice & Learn Project Covers:
        </h1>
        <ul className="space-y-3 list-disc list-inside text-gray-700 leading-relaxed">
          <li>
            The way of fetching data using{" "}
            <span className="font-semibold text-blue-600">
              TanStack (React Query)
            </span>
            .
          </li>
          <li>Error and Loading state handling.</li>
          <li>Garbage Collection Time & Stale Time.</li>
          <li>Real-time Polling in React Query.</li>
          <li>Create Pagination in React using React Query.</li>
          <li>
            Perform CRUD Operations using{" "}
            <code className="bg-gray-100 px-1 rounded">useMutation()</code>{" "}
            Hook.
          </li>
          <li>
            Synchronization of the URL Query Params and the current page using{" "}
            <code className="bg-gray-100 px-1 rounded">useSearchParams()</code>{" "}
            Hook.
          </li>
          <li>Infinite Scrolling in React Query.</li>
          <li>
            Learn and Use the
            <code className="bg-gray-100 px-1 rounded">
              react-intersection-observer
            </code>{" "}
            library for Infinite Scrolling.
          </li>
        </ul>
      </div>

      <NavLink to={"/rq"}>
        <button className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition cursor-pointer">
          Get Started
        </button>
      </NavLink>
    </div>
  );
};
