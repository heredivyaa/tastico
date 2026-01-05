"use client";

import { Spinner } from "@/components/ui/spinner";
import Link from "next/link";
import GoToBackButton from "@/components/shared/GoToBackButton";
import { useAdminUsers } from "@/hooks/admin/users/useAdminUsers";

const Users = () => {
  const {
    data: users = [],
    isLoading,
    isError,
  } = useAdminUsers();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner size={40} />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center text-red-500">
        Failed to load users
      </div>
    );
  }

  return (
    <div className="sm:p-1">
      <GoToBackButton />

      <h1 className="text-xl md:text-2xl font-semibold mb-4 text-white">
        Customers
      </h1>

      {/* ---------------- MOBILE VIEW ---------------- */}
      <div className="space-y-4 md:hidden">
        {users.length === 0 && (
          <p className="text-center text-gray-500">
            No customers found
          </p>
        )}

        {users.map((user: any) => (
          <Link
            key={user.id}
            href={`/admin/users/${user.id}`}
            className="block bg-white rounded-xl shadow p-4 space-y-2"
          >
            <div className="flex justify-between items-center">
              <h2 className="font-semibold">{user.name}</h2>
              <span className="text-xs text-gray-500">
                {new Date(user.createdAt).toLocaleDateString()}
              </span>
            </div>

            <p className="text-sm">
              <b>Email:</b> {user.email}{" "}
              {user.isEmailVerified ? "✅" : "❌"}
            </p>

            <p className="text-sm">
              <b>Phone:</b> {user.phone}{" "}
              {user.isPhoneVerified ? "✅" : "❌"}
            </p>
          </Link>
        ))}
      </div>

      {/* ---------------- DESKTOP VIEW ---------------- */}
      <div className="hidden md:block overflow-x-auto bg-white rounded-xl shadow">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Phone</th>
              <th className="p-3">Created At</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user: any) => (
              <tr
                key={user.id}
                className="border-t hover:bg-gray-50 cursor-pointer"
              >
                <td className="p-3">
                  <Link
                    href={`/admin/users/${user.id}`}
                    className="text-blue-600 hover:underline"
                  >
                    {user.name}
                  </Link>
                </td>
                <td className="p-3">
                  {user.email}{" "}
                  {user.isEmailVerified ? "✅" : "❌"}
                </td>
                <td className="p-3">
                  {user.phone}{" "}
                  {user.isPhoneVerified ? "✅" : "❌"}
                </td>
                <td className="p-3">
                  {new Date(user.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Users;
