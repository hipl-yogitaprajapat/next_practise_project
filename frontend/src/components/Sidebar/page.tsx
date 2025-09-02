"use client"
import { getCookie } from "@/utils/commons"
import Link from "next/link"
import { useEffect, useState } from "react"

const Sidebar = () => {
  const [role, setRole] = useState<string | null>(null)

  useEffect(() => {
    const r:any = getCookie("role")
    // console.log(r,"r");
    setRole(r)
  }, [])

  return (
    <aside className="w-64 bg-gray-900 text-white h-screen fixed left-0 top-0 flex flex-col">
      {/* Logo */}
      <div className="p-6 text-center border-b border-gray-700">
        <Link href="/dashboard" className="flex items-center justify-center">
          <img src="/assets/images/logo-dark.svg" alt="logo" className="h-10" />
        </Link>
      </div>

      {/* Menu */}
      <nav className="flex-1 overflow-y-auto p-4">
        <ul className="space-y-2">
          {/* Dashboard */}
          <li>
            <Link
              href="/dashboard"
              className="flex items-center p-2 rounded-lg hover:bg-gray-800"
            >
              <span className="mr-2">🏠</span>
              Dashboard
            </Link>
          </li>

          {/* Admin Only */}
          {role === "admin" && (
            <>
              <li className="mt-4 text-xs font-semibold uppercase text-gray-400">
                User Management
              </li>
              <li>
                <Link
                  href="/user-form"
                  className="flex items-center p-2 rounded-lg hover:bg-gray-800"
                >
                  <span className="mr-2">👤</span>
                  Add User
                </Link>
              </li>

              <li className="mt-4 text-xs font-semibold uppercase text-gray-400">
                Project Management
              </li>
              <li>
                <Link
                  href="/create-project"
                  className="flex items-center p-2 rounded-lg hover:bg-gray-800"
                >
                  <span className="mr-2">📂</span>
                  New Project
                </Link>
              </li>
              <li>
                <Link
                  href="/view-projects"
                  className="flex items-center p-2 rounded-lg hover:bg-gray-800"
                >
                  <span className="mr-2">📑</span>
                  View Projects
                </Link>
              </li>

              <li className="mt-4 text-xs font-semibold uppercase text-gray-400">
                Task Management
              </li>
              <li>
                <Link
                  href="/create-task"
                  className="flex items-center p-2 rounded-lg hover:bg-gray-800"
                >
                  <span className="mr-2">📝</span>
                  New Task
                </Link>
              </li>
            </>
          )}

          {/* Roles who can view tasks */}
          {(role === "admin" ||
            role === "developer" ||
            role === "tester" ||
            role === "designer") && (
            <li>
              <Link
                href="/view-task"
                className="flex items-center p-2 rounded-lg hover:bg-gray-800"
              >
                <span className="mr-2">📋</span>
                View Task
              </Link>
            </li>
          )}
        </ul>
      </nav>
    </aside>
  )
}

export default Sidebar
