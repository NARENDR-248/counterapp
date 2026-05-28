import React from "react";

const Header = () => {
  return (
    <header
      className="bg-gradient-to-r from-blue-600 to-blue-500 shadow-lg sticky top-0 z-50"
      style={{
        width: "100%",
        borderBottom: "2px solid #ffffff20",
      }}
    >
      <div
        className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo Section */}
        <div>
          <h1
            className="text-3xl font-bold text-white tracking-wide"
            style={{
              fontFamily: "Arial",
              letterSpacing: "1px",
            }}
          >
            CountApp
          </h1>

          <p
            className="text-blue-100 text-sm"
            style={{
              marginTop: "4px",
              fontSize: "14px",
            }}
          >
            A simple counter app built with React
          </p>
        </div>

        {/* Navigation */}
        <nav>
          <ul
            className="flex gap-8 text-white font-medium text-lg"
            style={{
              listStyle: "none",
              display: "flex",
              gap: "30px",
              margin: 0,
              padding: 0,
            }}
          >
            <li
              className="hover:text-yellow-300 cursor-pointer transition duration-300"
              style={{
                cursor: "pointer",
              }}
            >
              Home
            </li>

            <li
              className="hover:text-yellow-300 cursor-pointer transition duration-300"
              style={{
                cursor: "pointer",
              }}
            >
              About
            </li>

            <li
              className="hover:text-yellow-300 cursor-pointer transition duration-300"
              style={{
                cursor: "pointer",
              }}
            >
              Features
            </li>

            <li
              className="hover:text-yellow-300 cursor-pointer transition duration-300"
              style={{
                cursor: "pointer",
              }}
            >
              Contact
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;