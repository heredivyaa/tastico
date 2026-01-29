"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

import { usePartnerProfile } from "@/hooks/partner/profile/usePartnerProfile";
import { useUpdatePartnerPersonal } from "@/hooks/partner/profile/update/useUpdatePartnerPersonal";
import { useCities } from "@/hooks/city";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function UpdatePersonalProfilePage() {
  const router = useRouter();

  const { data } = usePartnerProfile();
  const profile = data?.profile;

  const { data: citiesData, isLoading: citiesLoading } = useCities();
  const cities = citiesData?.cities ?? [];

  const { mutate, isPending } = useUpdatePartnerPersonal();

  const [profileImage, setProfileImage] = useState<File | null>(null);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    line1: "",
    line2: "",
    pinCode: "",
    cityId: "",
  });

  useEffect(() => {
    if (!profile) return;

    const currentAddress = profile.addresses?.[0];

    setForm({
      name: profile.user.name || "",
      phone: profile.user.phone || "",
      line1: currentAddress?.line1 || "",
      line2: currentAddress?.line2 || "",
      pinCode: currentAddress?.pinCode?.toString() || "",
      cityId: currentAddress?.cityId || "",
    });
  }, [profile]);

  function handleSubmit() {
    if (!form.cityId) return;

    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("phone", form.phone);
    formData.append("line1", form.line1);
    formData.append("line2", form.line2);
    formData.append("pinCode", form.pinCode);
    formData.append("cityId", form.cityId);

    if (profileImage) {
      formData.append("profileImage", profileImage);
    }

    mutate(formData, {
      onSuccess: () => router.push("/partner/profile"),
    });
  }

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <div className="rounded-xl border card shadow-sm">
        {/* HEADER */}
        <div className="border-b px-6 py-5">
          <h1 className="text-2xl font-semibold">
            Personal Information
          </h1>
          <p className="text-sm text-muted-foreground">
            Update your personal details and profile picture
          </p>
        </div>

        {/* CONTENT */}
        <div className="px-6 py-8 space-y-8">
          {/* PROFILE IMAGE */}
          <div className="flex items-center gap-6">
            <div className="relative h-24 w-24 rounded-full overflow-hidden border">
              <Image
                src={
                  profileImage
                    ? URL.createObjectURL(profileImage)
                    : profile?.user?.userImage?.url || "/avatar.png"
                }
                alt="Profile"
                fill
                className="object-cover"
              />
            </div>

            <div className="space-y-1">
              <Label>Profile Image</Label>
              <Input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  setProfileImage(e.target.files?.[0] || null)
                }
                className="max-w-xs"
              />
              <p className="text-xs text-muted-foreground">
                JPG, PNG, WEBP • Max 5MB
              </p>
            </div>
          </div>

          {/* FORM */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Name</Label>
              <Input
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
              />
            </div>

            <div className="space-y-2">
              <Label>Phone</Label>
              <Input
                value={form.phone}
                onChange={(e) =>
                  setForm({ ...form, phone: e.target.value })
                }
              />
            </div>

            <div className="space-y-2">
              <Label>Address Line 1</Label>
              <Input
                value={form.line1}
                onChange={(e) =>
                  setForm({ ...form, line1: e.target.value })
                }
              />
            </div>

            <div className="space-y-2">
              <Label>Address Line 2</Label>
              <Input
                value={form.line2}
                onChange={(e) =>
                  setForm({ ...form, line2: e.target.value })
                }
              />
            </div>

            <div className="space-y-2">
              <Label>Pin Code</Label>
              <Input
                value={form.pinCode}
                onChange={(e) =>
                  setForm({ ...form, pinCode: e.target.value })
                }
              />
            </div>

            <div className="space-y-2">
              <Label>City</Label>
              <Select
                value={form.cityId}
                onValueChange={(value) =>
                  setForm({ ...form, cityId: value })
                }
                disabled={citiesLoading}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select city" />
                </SelectTrigger>

                <SelectContent className="bg-primary-foreground">
                  {cities.map((city: any) => (
                    <SelectItem key={city.id} value={city.id}>
                      {city.name}, {city.state}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* ACTIONS */}
          <div className="flex justify-end gap-3 pt-4">
            <Button
              variant="outline"
              onClick={() => router.back()}
            >
              Cancel
            </Button>

            <Button
              onClick={handleSubmit}
              disabled={isPending}
            >
              {isPending ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
