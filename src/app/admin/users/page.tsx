"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import { Spinner } from "@/components/ui/spinner";
import Link from "next/link";
import GoToBackButton from "@/components/shared/GoToBackButton";

type User = {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  createdAt: string;
};

const Users = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await api.get("/admin/dashboard/users/list");
        setUsers(res.data.users);
      } catch (err) {
        console.error("Failed to load users", err);
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner size={40} />
      </div>
    );
  }

  return (
    <div className="sm:p-1">
      <GoToBackButton/>
      <h1 className="text-xl md:text-2xl font-semibold mb-4 text-white">
        Customers
      </h1>

      {/* ---------------- MOBILE VIEW (CARDS) ---------------- */}
      <div className="space-y-4 md:hidden">
        {users.length === 0 && (
          <p className="text-center text-gray-500">
            No customers found
          </p>
        )}

        {users.map((user) => (
          <div
              key={user.id}
              className="bg-white rounded-xl shadow p-4 space-y-2"
            >
          <Link href={`users/${user.id}`}>
              <div className="flex justify-between items-center">
                <h2 className="font-semibold">{user.name}</h2>
                <span className="text-xs text-gray-500">
                  {new Date(user.createdAt).toLocaleDateString()}
                </span>
              </div>

              <p className="text-sm">
                <span className="font-medium">Email:</span>{" "}
                {user.email} {user.isEmailVerified ? "✅" : "❌"}
              </p>

              <p className="text-sm">
                <span className="font-medium">Phone:</span>{" "}
                {user.phone} {user.isPhoneVerified ? "✅" : "❌"}
              </p>
          </Link>
            </div>
        ))}
      </div>

      {/* ---------------- DESKTOP VIEW (TABLE) ---------------- */}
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
            {users.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  className="p-4 text-center text-gray-500"
                >
                  No customers found
                </td>
              </tr>
            )}

            {users.map((user) => (
              <tr
                key={user.id}
                className="border-t hover:bg-gray-50"
              >
                <td className="p-3">{user.name}</td>
                <td className="p-3">
                  {user.email} {user.isEmailVerified ? "✅" : "❌"}
                </td>
                <td className="p-3">
                  {user.phone} {user.isPhoneVerified ? "✅" : "❌"}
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
