"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

import { useUserProfile } from "@/hooks/user/useUserProfile";
import { useUpdateProfile } from "@/hooks/user/useUpdateProfile";
import { useCities } from "@/hooks/city";

export default function UpdateProfilePage() {
  const router = useRouter();

  const { data: user, isLoading } = useUserProfile();
  const { data: cityData } = useCities();
  const updateProfile = useUpdateProfile();

  const cities = cityData?.cities ?? [];

  const [form, setForm] = useState({
    name: "",
    phone: "",
    line1: "",
    line2: "",
    pinCode: "",
    cityId: "",
    image: null as File | null,
  });

  /* ---------------- INIT FORM ---------------- */
  useEffect(() => {
    if (!user) return;

    const addr = user.customerProfile?.address;

    setForm({
      name: user.name || "",
      phone: user.phone || "",
      line1: addr?.line1 || "",
      line2: addr?.line2 || "",
      pinCode: addr?.pinCode?.toString() || "",
      cityId: addr?.cityId || "",
      image: null,
    });
  }, [user]);

  /* ---------------- HANDLERS ---------------- */
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.[0]) return;
    setForm({ ...form, image: e.target.files[0] });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const fd = new FormData();
    fd.append("name", form.name);
    fd.append("phone", form.phone);
    fd.append("line1", form.line1);
    fd.append("line2", form.line2);
    fd.append("pinCode", form.pinCode);
    fd.append("cityId", form.cityId);
    if (form.image) fd.append("image", form.image);

    try {
      await updateProfile.mutateAsync(fd);
      alert("Profile updated successfully!");
      router.push("/user/profile/index");
    } catch {
      alert("Failed to update profile");
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center mt-10">
        <Spinner className="h-6 w-6 text-green-500" />
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto p-6 space-y-6 bg-amber-100">
      <h1 className="text-3xl font-bold text-center">Update Profile</h1>

      {/* IMAGE PREVIEW */}
      <div className="flex justify-center">
        {form.image ? (
          <Image
            src={URL.createObjectURL(form.image)}
            alt="Preview"
            width={120}
            height={120}
            className="rounded-full border"
          />
        ) : user?.userImage?.url ? (
          <Image
            src={user.userImage.url}
            alt="Profile"
            width={120}
            height={120}
            className="rounded-full border"
          />
        ) : (
          <div className="w-28 h-28 bg-gray-700 rounded-full text-white flex items-center justify-center text-3xl">
            {user?.name?.[0]}
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input type="file" accept="image/*" onChange={handleImage} />
        <Input name="name" value={form.name} onChange={handleChange} placeholder="Full Name" />
        <Input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone Number" />
        <Input name="line1" value={form.line1} onChange={handleChange} placeholder="Address Line 1" />
        <Input name="line2" value={form.line2} onChange={handleChange} placeholder="Address Line 2" />
        <Input name="pinCode" type="number" value={form.pinCode} onChange={handleChange} placeholder="Pin Code" />

        {/* CITY DROPDOWN */}
        <select
          name="cityId"
          value={form.cityId}
          onChange={handleChange}
          className="w-full border rounded px-3 py-2"
          required
        >
          <option value="">Select City</option>
          {cities.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}, {c.district}
            </option>
          ))}
        </select>

        <Button className="w-full" disabled={updateProfile.isPending}>
          {updateProfile.isPending ? "Saving..." : "Update Profile"}
        </Button>
      </form>
    </div>
  );
}
