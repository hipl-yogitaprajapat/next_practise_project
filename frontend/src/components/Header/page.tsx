// components/Header.tsx
"use client";
import { removeCookie } from "@/utils/commons";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";


const Header = () => {
  const { data: session } = useSession()
  const router = useRouter();

  const handleLogout = async () => {
    removeCookie("token");
    removeCookie("is_login");
    removeCookie("role");
    router.push(`/login`)
  }

  return (
    <>
      <header className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold">MyApp</h1>
        <nav className="flex space-x-6">
          <Link href="" className="hover:text-gray-300">Home</Link>
          <Link href="" className="hover:text-gray-300">About</Link>
          <Link href="" className="hover:text-gray-300">Contact</Link>
        </nav>

        {session ? (
            <button
              onClick={() => signOut()}
              className="p-2 bg-red-500 text-white rounded"
            >
              Logout
            </button>
          ) : (
          <button
            onClick={handleLogout}
            className="p-2 bg-red-500 text-white rounded"
          >
            Logout
          </button>
        )
        }
      </header>

    </>
  );
};

export default Header;
