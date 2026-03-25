import { useState } from "react";
import { NavLink } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi"; // React Icons


export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-gray-900 text-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <NavLink to="/">
          <h1 className="text-2xl font-bold tracking-wide ">{"{ "}TanStack Query{" }"}</h1>
          
        </NavLink>

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-6 text-lg font-medium">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "text-blue-300 border-b-2 border-blue-300 pb-1"
                : "hover:text-blue-300"
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/trad"
            className={({ isActive }) =>
              isActive
                ? "text-blue-300 border-b-2 border-blue-300 pb-1"
                : "hover:text-blue-300"
            }
          >
            FetchOld
          </NavLink>
          <NavLink
            to="/rq"
            className={({ isActive }) =>
              isActive
                ? "text-blue-300 border-b-2 border-blue-300 pb-1"
                : "hover:text-blue-300"
            }
          >
            FetchRQ
          </NavLink>
          <NavLink
            to="/infinite"
            className={({ isActive }) =>
              isActive
                ? "text-blue-300 border-b-2 border-blue-300 pb-1"
                : "hover:text-blue-300"
            }
          >
            InfiniteScroll
          </NavLink>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden focus:outline-none"
        >
          {isOpen ? (
            <HiX className="w-7 h-7" />
          ) : (
            <HiMenu className="w-7 h-7" />
          )}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-gray-800 px-6 pb-4 space-y-3 text-lg font-medium">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "block text-blue-300 border-b-2 border-blue-300 pb-1"
                : "block hover:text-blue-300"
            }
            onClick={() => setIsOpen(false)}
          >
            Home
          </NavLink>
          <NavLink
            to="/trad"
            className={({ isActive }) =>
              isActive
                ? "block text-blue-300 border-b-2 border-blue-300 pb-1"
                : "block hover:text-blue-300"
            }
            onClick={() => setIsOpen(false)}
          >
            FetchOld
          </NavLink>
          <NavLink
            to="/rq"
            className={({ isActive }) =>
              isActive
                ? "block text-blue-300 border-b-2 border-blue-300 pb-1"
                : "block hover:text-blue-300"
            }
            onClick={() => setIsOpen(false)}
          >
            FetchRQ
          </NavLink>
          <NavLink
            to="/infinite"
            className={({ isActive }) =>
              isActive
                ? "block text-blue-300 border-b-2 border-blue-300 pb-1"
                : "block hover:text-blue-300"
            }
            onClick={() => setIsOpen(false)}
          >
            InfiniteScroll
          </NavLink>
        </div>
      )}
    </header>
  );
};
