"use client";

import Link from "next/link";
import { Spinner } from "@/components/ui/spinner";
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
      <div className="text-center text-error-500">
        Failed to load users
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <GoToBackButton />

      <h1 className="text-xl md:text-2xl font-semibold">
        Customers
      </h1>

      {/* ================= MOBILE VIEW ================= */}
      <div className="space-y-4 md:hidden">
        {users.length === 0 && (
          <p className="text-center text-muted-foreground">
            No customers found
          </p>
        )}

        {users.map((user: any) => (
          <Link
            key={user.id}
            href={`/admin/users/${user.id}`}
            className="block bg-card text-card-foreground border border-border rounded-xl shadow-sm p-4 space-y-2 hover:bg-muted transition"
          >
            <div className="flex justify-between items-center">
              <h2 className="font-semibold">
                {user.name}
              </h2>
              <span className="text-xs text-muted-foreground">
                {new Date(user.createdAt).toLocaleDateString()}
              </span>
            </div>

            <p className="text-sm">
              <span className="text-muted-foreground font-medium">
                Email:
              </span>{" "}
              {user.email}{" "}
              {user.isEmailVerified ? "✅" : "❌"}
            </p>

            <p className="text-sm">
              <span className="text-muted-foreground font-medium">
                Phone:
              </span>{" "}
              {user.phone}{" "}
              {user.isPhoneVerified ? "✅" : "❌"}
            </p>
          </Link>
        ))}
      </div>

      {/* ================= DESKTOP VIEW ================= */}
      <div className="hidden md:block overflow-x-auto bg-card border border-border rounded-xl shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-muted text-left">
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
                className="border-t border-border hover:bg-muted/60 transition"
              >
                <td className="p-3 font-medium">
                  <Link
                    href={`/admin/users/${user.id}`}
                    className="text-primary underline-offset-4 hover:underline"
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

                <td className="p-3 text-muted-foreground">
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
