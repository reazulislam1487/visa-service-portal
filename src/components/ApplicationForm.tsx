"use client";

import { useState, useEffect } from "react";
import ProgressBar from "./ProgressBar";

const steps = [
  "Form Submitted",
  "Documents Verified",
  "Payment Done",
  "Visa Approved",
  "Passport Issued",
];

export default function ApplicationForm() {
  const [name, setName] = useState("");
  const [passport, setPassport] = useState("");
  const [visaType, setVisaType] = useState("");
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);

  // Load saved data from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("application");
    if (saved) {
      const data = JSON.parse(saved);

      setName(data.name || "");
      setPassport(data.passport || "");
      setVisaType(data.visaType || "");
      // Ensure completedSteps is always an array
      setCompletedSteps(
        Array.isArray(data.completedSteps) ? data.completedSteps : []
      );
    }
  }, []);

  // Toggle completed steps
  const toggleStep = (step: string) => {
    if (completedSteps.includes(step)) {
      setCompletedSteps(completedSteps.filter((s) => s !== step));
    } else {
      setCompletedSteps([...completedSteps, step]);
    }
  };

  // Save application to localStorage
  const handleSave = () => {
    const data = { name, passport, visaType, completedSteps };
    localStorage.setItem("application", JSON.stringify(data));
    alert("Application progress saved!");
  };

  return (
    <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6">
      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">
        Application Form
      </h2>

      {/* Name */}
      <div className="mb-4">
        <label className="block text-gray-700 dark:text-gray-200 mb-1">
          Full Name
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
        />
      </div>

      {/* Passport Number */}
      <div className="mb-4">
        <label className="block text-gray-700 dark:text-gray-200 mb-1">
          Passport Number
        </label>
        <input
          type="text"
          value={passport}
          onChange={(e) => setPassport(e.target.value)}
          className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
        />
      </div>

      {/* Visa Type */}
      <div className="mb-4">
        <label className="block text-gray-700 dark:text-gray-200 mb-1">
          Visa Type
        </label>
        <select
          value={visaType}
          onChange={(e) => setVisaType(e.target.value)}
          className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
        >
          <option value="">Select Visa Type</option>
          <option value="Tourist">Tourist</option>
          <option value="Business">Business</option>
          <option value="Student">Student</option>
        </select>
      </div>

      {/* Completed Steps */}
      <div className="mb-6">
        <label className="block text-gray-700 dark:text-gray-200 mb-2 font-semibold">
          Completed Steps
        </label>
        <div className="space-y-1 mb-4">
          {steps.map((step) => (
            <label
              key={step}
              className="flex items-center gap-2 text-gray-700 dark:text-gray-300"
            >
              <input
                type="checkbox"
                checked={completedSteps.includes(step)}
                onChange={() => toggleStep(step)}
                className="accent-blue-500"
              />
              {step}
            </label>
          ))}
        </div>

        {/* Progress Bar */}
        <ProgressBar completed={completedSteps.length} total={steps.length} />
      </div>

      {/* Save Button */}
      <button
        onClick={handleSave}
        className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-semibold transition"
      >
        Save Progress
      </button>
    </div>
  );
}
