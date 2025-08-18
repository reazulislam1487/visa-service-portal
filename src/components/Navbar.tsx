"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white dark:bg-gray-800 shadow-md">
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
        </div>
      </div>
    </nav>
  );
}
