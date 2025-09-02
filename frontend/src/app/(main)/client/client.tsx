"use client"
import { signOut, useSession } from "next-auth/react"

const client = () => {
      const { data: session } = useSession()
  return (
    <>
    <div>client</div>
      {session && (
                <>
                  <p>Welcome, {session.user?.name} {session.user?.email}</p>
                  <button 
                    onClick={() => signOut()} 
                    className="p-2 bg-red-500 text-white rounded"
                  >
                    Logout
                  </button>
                </>)}
    </>
  )
}

export default client