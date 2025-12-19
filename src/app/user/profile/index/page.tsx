"use client";

import Image from "next/image";
import Link from "next/link";

import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";

import { useUserProfile } from "@/hooks/user/useUserProfile";

export default function UserProfilePage() {
  const { data: user, isLoading,isError } = useUserProfile();


  if (isLoading) {
    return (
      <div className="flex justify-center mt-10">
        <Spinner className="h-6 w-6 text-green-500" />
      </div>
    );
  }

  if (isError || !user) {
    return (
      <div className="text-center text-red-500 mt-10">
        Failed to load profile.
      </div>
    );
  }

  const address = user.customerProfile?.address;

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6 bg-amber-50">
      <h1 className="text-3xl font-bold text-center">My Profile</h1>

      <div className="border rounded-xl p-6 shadow space-y-6">

        {/* ---------------- PROFILE IMAGE ---------------- */}
        <div className="flex justify-center">
          {user.userImage?.url ? (
            <Image
              src={user.userImage.url}
              alt="Profile"
              width={130}
              height={130}
              className="rounded-full border shadow"
            />
          ) : (
            <div className="w-32 h-32 bg-gray-700 rounded-full text-white text-3xl flex items-center justify-center">
              {user.name?.[0]}
            </div>
          )}
        </div>

        {/* ---------------- USER DETAILS ---------------- */}
        <div className="space-y-2 text-gray-700">
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone:</strong> {user.phone}</p>

          <p>
            <strong>Address Line 1:</strong>{" "}
            {address?.line1 || "Not provided"}
          </p>

          <p>
            <strong>Address Line 2:</strong>{" "}
            {address?.line2 || "Not provided"}
          </p>

          <p>
            <strong>City:</strong>{" "}
            {address?.cityId || "No city selected"}
          </p>

          <p>
            <strong>Pincode:</strong>{" "}
            {address?.pinCode || "-"}
          </p>
        </div>

        {/* ---------------- UPDATE BUTTON ---------------- */}
        <Link href="/user/profile/update">
          <Button className="w-full mt-4">
            Update Profile
          </Button>
        </Link>

      </div>
    </div>
  );
}
