//admin/users/[id]/page.tsx
"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import api from "@/lib/api";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";
import GoToBackButton from "@/components/shared/GoToBackButton";

type UserDetails = {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  createdAt: string;
  customerProfile?: {
    id: string;
    address?: {
      line1?: string;
      city?: string;
      state?: string;
      pincode?: string;
    } | null;
  };
};

const UserDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const [user, setUser] = useState<UserDetails | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUser() {
      try {
        const res = await api.get(
          `/admin/dashboard/users/get/${id}`
        );
        setUser(res.data.user);
      } catch (err) {
        console.error("Failed to fetch user", err);
      } finally {
        setLoading(false);
      }
    }

    if (id) fetchUser();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner size={40} />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500">
        User not found
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 max-w-3xl mx-auto">

      <div className="bg-white rounded-xl shadow p-6 space-y-4">
      <GoToBackButton/>
        <h1 className="text-xl font-semibold">
          Customer Details
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-gray-500">Name</p>
            <p className="font-medium">{user.name}</p>
          </div>

          <div>
            <p className="text-gray-500">Email</p>
            <p>
              {user.email}{" "}
              {user.isEmailVerified ? "✅" : "❌"}
            </p>
          </div>

          <div>
            <p className="text-gray-500">Phone</p>
            <p>
              {user.phone}{" "}
              {user.isPhoneVerified ? "✅" : "❌"}
            </p>
          </div>

          <div>
            <p className="text-gray-500">Joined On</p>
            <p>
              {new Date(user.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        {/* Address */}
        {user.customerProfile?.address && (
          <div className="pt-4 border-t">
            <p className="text-gray-500 text-sm mb-1">
              Address
            </p>
            <p className="text-sm">
              {user.customerProfile.address.line1},{" "}
              {user.customerProfile.address.city},{" "}
              {user.customerProfile.address.state} -{" "}
              {user.customerProfile.address.pincode}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDetailsPage;
