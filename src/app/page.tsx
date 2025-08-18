import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="bg-gray-50 dark:bg-gray-900 min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-blue-600 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 py-20 sm:py-32 flex flex-col-reverse lg:flex-row items-center gap-8">
          {/* Text Content */}
          <div className="text-center lg:text-left lg:w-1/2">
            <h1 className="text-4xl sm:text-5xl font-bold text-white">
              Your Visa, Simplified
            </h1>
            <p className="mt-6 text-lg text-white/90">
              Explore visa services, track your application, and make your
              travel process hassle-free.
            </p>
            <div className="mt-8 flex justify-center lg:justify-start gap-4">
              <Link
                href="/services"
                className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg shadow-md hover:bg-gray-100 transition"
              >
                Explore Services
              </Link>
              <Link
                href="/my-application"
                className="px-6 py-3 border border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-600 transition"
              >
                Track Application
              </Link>
            </div>
          </div>

          {/* Hero Image */}
          <div className="lg:w-1/2 flex justify-center">
            <div className="relative w-full max-w-md h-80 sm:h-96 lg:h-96">
              <Image
                src="/image.png"
                alt="Visa Services"
                fill
                className="object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features / Short Description */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-gray-800 dark:text-white text-center">
          Why Choose Our Portal?
        </h2>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md text-center">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
              Fast Processing
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Get estimated processing times and stay updated on every step.
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md text-center">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
              Easy Tracking
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Track your visa application progress with a simple dashboard.
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md text-center">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
              Wide Range of Services
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Explore tourist, business, student, and other visa types easily.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
