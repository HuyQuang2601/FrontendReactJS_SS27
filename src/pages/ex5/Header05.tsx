import { Link, Outlet } from "react-router-dom";

export default function Header05() {
  return (
    <>
      <div className="flex min-h-screen">
        <aside className="w-64 bg-gradient-to-b from-indigo-500 to-blue-500 text-white p-6 flex flex-col justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-8">📄 My Blog</h1>
            <nav>
              <Link to="/blog/posts" className="block bg-indigo-600 py-2 px-4 rounded hover:bg-indigo-700 transition">
                Posts
              </Link>
            </nav>
          </div>
          <footer className="text-sm text-gray-200 mt-8 border-t pt-4">© 2025 My Blog</footer>
        </aside>
        <main className="flex-1 bg-gray-50 p-10">
          <Outlet />
        </main>
      </div>
    </>
  );
}