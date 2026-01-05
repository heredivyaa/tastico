"use client";

import { useParams } from "next/navigation";
import { Spinner } from "@/components/ui/spinner";
import GoToBackButton from "@/components/shared/GoToBackButton";
import { useAdminUserDetails } from "@/hooks/admin/users/useAdminUserDetails";

const UserDetailsPage = () => {
  const { id } = useParams<{ id: string }>();

  const {
    data: user,
    isLoading,
    isError,
  } = useAdminUserDetails(id);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner size={40} />
      </div>
    );
  }

  if (isError || !user) {
    return (
      <div className="text-center text-red-500">
        User not found
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 max-w-3xl mx-auto">
      <div className="bg-white rounded-xl shadow p-6 space-y-4">
        <GoToBackButton />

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

        {user.customerProfile?.address && (
          <div className="pt-4 border-t text-sm">
            <p className="text-gray-500 mb-1">Address</p>
            <p>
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
