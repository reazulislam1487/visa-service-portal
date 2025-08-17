"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
        <Link
          href="/"
          className="text-2xl font-bold text-gray-800 dark:text-white"
        >
          VisaPortal
        </Link>
        <div className="flex items-center space-x-4">
          <Link
            href="/services"
            className="text-gray-700 dark:text-gray-200 hover:text-blue-600"
          >
            Services
          </Link>
          <Link
            href="/my-application"
            className="text-gray-700 dark:text-gray-200 hover:text-blue-600"
          >
            My Application
          </Link>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="px-3 py-1 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-md"
          >
            {darkMode ? "Light" : "Dark"}
          </button>
        </div>
      </div>
    </nav>
  );
}
