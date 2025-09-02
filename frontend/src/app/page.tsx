import Dashboard from "@/components/Header/page";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-80 text-center">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">
          Welcome
        </h1>

        <div className="flex flex-col gap-4">
          <Link
            href="/login"
            className="w-full bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700 transition"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="w-full bg-gray-200 text-gray-800 py-2 rounded-xl hover:bg-gray-300 transition"
          >
            Register
          </Link>
        </div>
      </div>
    </div>
  );
}
