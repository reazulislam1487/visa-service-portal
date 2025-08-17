export default function Footer() {
  return (
    <footer className="bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300 py-6 mt-12">
      <div className="max-w-7xl mx-auto text-center">
        <p>© {new Date().getFullYear()} VisaPortal. All rights reserved.</p>
      </div>
    </footer>
  );
}
