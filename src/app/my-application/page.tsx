import ApplicationForm from "@/components/ApplicationForm";

export default function MyApplicationPage() {
  return (
    <main className="bg-gray-50 dark:bg-gray-900 min-h-screen py-12">
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white text-center mb-8">
          My Visa Application
        </h1>

        <p className="text-center text-gray-600 dark:text-gray-300 mb-12">
          Fill out your application details below and track your progress. You
          can save your progress and continue anytime.
        </p>

        {/* Application Form */}
        <ApplicationForm></ApplicationForm>
      </div>
    </main>
  );
}
