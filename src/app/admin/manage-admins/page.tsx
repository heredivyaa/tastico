"use client";

import { useEffect, useState } from "react";
import { toast } from "react-toastify";

type Admin = {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  createdAt: string;
};

export default function ManageAdminsPage() {
  const [admins, setAdmins] = useState<Admin[]>([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const [submitting, setSubmitting] = useState(false);

  /* ----------------------------------------
     FETCH ADMINS
  ---------------------------------------- */
  const fetchAdmins = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/admin/dashboard/manage-admins");
      const data = await res.json();

      if (!res.ok) throw new Error(data.message);
      setAdmins(data.admins);
    } catch (err: any) {
      toast.error(err.message || "Failed to load admins");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdmins();
  }, []);

  /* ----------------------------------------
     CREATE ADMIN
  ---------------------------------------- */
  const handleCreateAdmin = async () => {
    try {
      setSubmitting(true);

      const res = await fetch(
        "/api/admin/dashboard/manage-admins/make-admin",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      toast.success("Admin created successfully");
      setForm({ name: "", email: "", phone: "", password: "" });
      fetchAdmins();
    } catch (err: any) {
      toast.error(err.message || "Failed to create admin");
    } finally {
      setSubmitting(false);
    }
  };

  /* ----------------------------------------
     UI
  ---------------------------------------- */
  return (
    <div className="space-y-6 px-2 sm:px-6  max-w-7xl ">

      {/* PAGE HEADER */}
      <div className="card">
        <h1 className="card-title text-lg sm:text-xl">Manage Admins</h1>
        <p className="card-description text-sm">
          Create and manage platform administrators
        </p>
      </div>

      {/* CREATE ADMIN */}
      <div className="card w-full max-w-full sm:max-w-xl">
        <div className="card-header">
          <h2 className="card-title text-base sm:text-lg">
            Create New Admin
          </h2>
        </div>

        <div className="card-content">
          <div className="grid gap-4">
            {["name", "email", "phone", "password"].map((field) => (
              <input
                key={field}
                type={field === "password" ? "password" : "text"}
                placeholder={field.toUpperCase()}
                value={(form as any)[field]}
                onChange={(e) =>
                  setForm({ ...form, [field]: e.target.value })
                }
                className="w-full rounded-md bg-input text-foreground border border-border px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            ))}
          </div>
        </div>

        <div className="card-footer">
          <button
            onClick={handleCreateAdmin}
            disabled={submitting}
            className="btn-primary w-full sm:w-auto"
          >
            {submitting ? "Creating..." : "Create Admin"}
          </button>
        </div>
      </div>

      {/* ADMIN LIST */}
      <div className="card">
        <div className="card-header">
          <h2 className="card-title text-base sm:text-lg">All Admins</h2>
        </div>

        {loading ? (
          <p className="text-muted-foreground p-4">
            Loading admins...
          </p>
        ) : admins.length === 0 ? (
          <p className="text-muted-foreground p-4">
            No admins found
          </p>
        ) : (
          <>
            {/* DESKTOP TABLE */}
            <div className="hidden md:block">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-muted">
                    <tr className="text-left text-muted-foreground">
                      <th className="px-4 py-3">Name</th>
                      <th className="px-4 py-3">Email</th>
                      <th className="px-4 py-3">Phone</th>
                      <th className="px-4 py-3">Role</th>
                      <th className="px-4 py-3">Created</th>
                    </tr>
                  </thead>
                  <tbody>
                    {admins.map((admin) => (
                      <tr
                        key={admin.id}
                        className="border-t border-border hover:bg-muted/40"
                      >
                        <td className="px-4 py-3">{admin.name}</td>
                        <td className="px-4 py-3">{admin.email}</td>
                        <td className="px-4 py-3">{admin.phone}</td>
                        <td className="px-4 py-3">{admin.role}</td>
                        <td className="px-4 py-3 text-muted-foreground">
                          {new Date(
                            admin.createdAt
                          ).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* MOBILE CARDS */}
            <div className="space-y-2 md:hidden">
              {admins.map((admin) => (
                <div
                  key={admin.id}
                  className="border border-border rounded-lg p-2 bg-background shadow-sm"
                >
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-semibold text-sm">
                      {admin.name}
                    </h3>
                    <span className="text-xs bg-muted px-2 py-1 rounded">
                      {admin.role}
                    </span>
                  </div>

                  <div className="space-y-1 text-xs text-muted-foreground">
                    <p>
                      <span className="font-medium text-foreground">
                        Email:
                      </span>{" "}
                      {admin.email}
                    </p>
                    <p>
                      <span className="font-medium text-foreground">
                        Phone:
                      </span>{" "}
                      {admin.phone}
                    </p>
                    <p>
                      <span className="font-medium text-foreground">
                        Created:
                      </span>{" "}
                      {new Date(
                        admin.createdAt
                      ).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
