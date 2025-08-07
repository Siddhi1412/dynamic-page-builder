// app/page.js
import { readFile } from "fs/promises";
import path from "path";
import Link from "next/link";

export default async function HomePage() {
  const filePath = path.join(process.cwd(), "src", "data", "pages.json");
  const fileData = await readFile(filePath, "utf-8");
  const pages = JSON.parse(fileData);
  const slugs = Object.keys(pages);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-100">
      {/* ✅ NAVBAR */}
      <nav className="bg-white shadow-md">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-700">🌐 Dynamic Web Pages</h1>
        </div>
      </nav>

      {/* ✅ MAIN CONTENT */}
      <main className="max-w-4xl mx-auto p-8 text-center">
        <h2 className="text-4xl font-semibold text-blue-800 mb-6">Choose a Page</h2>
        <p className="text-gray-600 mb-10">
          These pages were generated dynamically via the API.
        </p>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {slugs.map((slug) => (
            <li key={slug}>
              <Link
                href={`/${slug}`}
                className="block bg-white p-6 rounded-xl shadow-md hover:shadow-xl hover:bg-blue-50 transition duration-200 text-xl font-medium text-blue-700"
              >
                🔗 {slug.replace(/-/g, " ").toUpperCase()}
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
