import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "School Search",
  description: "Find schools easily in Lagos",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <Navbar />
        <main className="min-h-screen container mx-auto px-4 py-6">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

function Navbar() {
  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto flex justify-between items-center py-4 px-4">
        <h1 className="text-xl font-bold text-blue-600">School Search</h1>
        <div className="space-x-4">
          <a href="/" className="text-gray-700 hover:text-blue-600">
            Home
          </a>
          <a href="/search" className="text-gray-700 hover:text-blue-600">
            Search
          </a>
          <a href="/login" className="text-gray-700 hover:text-blue-600">
            Login
          </a>
        </div>
      </div>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-200 mt-8">
      <div className="container mx-auto text-center py-4">
        <p>&copy; {new Date().getFullYear()} School Search. All rights reserved.</p>
      </div>
    </footer>
  );
}
