"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Image from "next/image";
import { useRouter } from "next/navigation";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

export default function UpdateProfilePage() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [cities, setCities] = useState<any[]>([]);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    line1: "",
    line2: "",
    pinCode: "",
    cityId: "",
    image: null as File | null,
  });

  useEffect(() => {
    async function init() {
      const [profileRes, cityRes] = await Promise.all([
        axios.get("/api/users/profile/get"),
        axios.get("/api/admin/dashboard/city/list"),
      ]);

      const u = profileRes.data.user;
      const addr = u.customerProfile?.address;

      setUser(u);
      setCities(cityRes.data.cities || []);

      setForm({
        name: u.name || "",
        phone: u.phone || "",
        line1: addr?.line1 || "",
        line2: addr?.line2 || "",
        pinCode: addr?.pinCode?.toString() || "",
        cityId: addr?.cityId || "",
        image: null,
      });

      setLoading(false);
    }

    init();
  }, []);

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImage = (e: any) => {
    setForm({ ...form, image: e.target.files[0] });
  };

  async function handleSubmit(e: any) {
    e.preventDefault();
    setSaving(true);

    const fd = new FormData();
    fd.append("name", form.name);
    fd.append("phone", form.phone);
    fd.append("line1", form.line1);
    fd.append("line2", form.line2);
    fd.append("pinCode", form.pinCode);
    fd.append("cityId", form.cityId);
    if (form.image) fd.append("image", form.image);

    try {
      await axios.put("/api/users/profile/update", fd);
      alert("Profile updated successfully!");
      router.push("/user/profile/index");
    } catch (err) {
      alert("Failed to update profile");
    } finally {
      setSaving(false);
    }
  }

  if (loading)
    return (
      <div className="flex justify-center mt-10">
        <Spinner className="h-6 w-6 text-green-500" />
      </div>
    );

  return (
    <div className="max-w-xl mx-auto p-6 space-y-6 bg-amber-100">
      <h1 className="text-3xl font-bold text-center">Update Profile</h1>

      {/* Image Preview */}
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

        {/* ✅ City Dropdown */}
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

        <Button className="w-full" disabled={saving}>
          {saving ? "Saving..." : "Update Profile"}
        </Button>
      </form>
    </div>
  );
}
