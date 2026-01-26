"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

import { useUserProfile } from "@/hooks/user/useUserProfile";
import { useUpdateProfile } from "@/hooks/user/useUpdateProfile";

export default function UpdateProfilePage() {
  const router = useRouter();

  const { data: user, isLoading } = useUserProfile();
  const updateProfile = useUpdateProfile();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    line1: "",
    line2: "",
    pinCode: "",
    image: null as File | null,
  });

  useEffect(() => {
    if (!user) return;

    const addr = user.customerProfile?.address;

    setForm({
      name: user.name || "",
      phone: user.phone || "",
      line1: addr?.line1 || "",
      line2: addr?.line2 || "",
      pinCode: addr?.pinCode?.toString() || "",
      image: null,
    });
  }, [user]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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
    if (form.image) fd.append("image", form.image);

    await updateProfile.mutateAsync(fd);
    router.push("/user/dashboard/profile");
  };

  /* ---------------- LOADING ---------------- */
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Spinner size={44} />
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-background py-2">
      <div className="max-w-xl mx-auto px-4 space-y-2">

        {/* HEADING */}
        <h1 className="text-2xl sm:text-3xl font-extrabold text-center text-foreground">
          Update Profile
        </h1>

        {/* CARD */}
        <div className="bg-card text-card-foreground rounded-2xl p-6 sm:p-8 shadow-lg border border-border space-y-4">

          {/* PROFILE IMAGE */}
          <div className="flex justify-center">
            {form.image ? (
              <Image
                src={URL.createObjectURL(form.image)}
                alt="Preview"
                width={140}
                height={140}
                className="rounded-full object-cover border-4 border-primary shadow-md"
              />
            ) : user?.userImage?.url ? (
              <Image
                src={user.userImage.url}
                alt="Profile"
                width={140}
                height={140}
                className="rounded-full object-cover border-4 border-primary shadow-md"
              />
            ) : (
              <div className="w-36 h-36 rounded-full bg-primary text-primary-foreground text-4xl font-bold flex items-center justify-center shadow-md">
                {user?.name?.[0]+(user?.name?.split(" ")[1]?.[0] || "")}
              </div>
            )}
          </div>

          {/* FORM */}
          <form onSubmit={handleSubmit} className="space-y-4">

            <FormField label="Profile Image">
              <Input type="file" accept="image/*" onChange={handleImage} />
            </FormField>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField label="Full Name">
                <Input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter full name"
                />
              </FormField>

              <FormField label="Phone Number">
                <Input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                />
              </FormField>
            </div>

            <FormField label="Address Line 1">
              <Input
                name="line1"
                value={form.line1}
                onChange={handleChange}
                placeholder="House / Street"
              />
            </FormField>

            <FormField label="Address Line 2">
              <Input
                name="line2"
                value={form.line2}
                onChange={handleChange}
                placeholder="Area / Landmark (optional)"
              />
            </FormField>

            <FormField label="Pin Code">
              <Input
                name="pinCode"
                type="number"
                value={form.pinCode}
                onChange={handleChange}
                placeholder="Enter pin code"
              />
            </FormField>

            <Button
              size="lg"
              className="w-full"
              disabled={updateProfile.isPending}
            >
              {updateProfile.isPending ? "Saving..." : "Update Profile"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}

/* ================= FORM FIELD ================= */

function FormField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium text-muted-foreground">
        {label}
      </label>
      {children}
    </div>
  );
}
