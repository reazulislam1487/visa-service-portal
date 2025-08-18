"use client";

import { useState, useEffect } from "react";
import ServiceCard from "@/components/ServiceCard";
import servicesData from "@/data/services.json";

export default function ServicesPage() {
  const [services, setServices] = useState(servicesData);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");

  useEffect(() => {
    let filtered = servicesData;

    // Filter by type (actually inside name)
    if (filter) {
      filtered = filtered.filter((s) =>
        s.name.toLowerCase().includes(filter.toLowerCase())
      );
    }

    // Search by name
    if (search) {
      filtered = filtered.filter((s) =>
        s.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    setServices(filtered);
  }, [search, filter]);

  return (
    <main className="bg-gray-50 dark:bg-gray-900 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white text-center mb-8">
          Visa Services
        </h1>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8 justify-between">
          <input
            type="text"
            placeholder="Search services..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full sm:w-1/2 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full sm:w-1/4 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
          >
            <option value="">All Types</option>
            <option value="tourist">Tourist</option>
            <option value="business">Business</option>
            <option value="student">Student</option>
            <option value="work">Work</option>
            <option value="transit">Transit</option>
            <option value="family">Family</option>
            <option value="medical">Medical</option>
          </select>
        </div>

        {/* Services Grid */}
        {services.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-600 dark:text-gray-300">
            No services found.
          </p>
        )}
      </div>
    </main>
  );
}
