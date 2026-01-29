"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import {
  useUpdatePartnerProfessional,
  ServiceCategory,
} from "@/hooks/partner/profile/update/useUpdatePartnerProfessional";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { usePartnerProfile } from "@/hooks/partner/profile/usePartnerProfile";

const SERVICE_CATEGORIES: ServiceCategory[] = [
  "CHEF",
  "COOK",
  "BARTENDER",
  "WAITER",
  "CLEANER",
];

export default function UpdateProfessionalProfilePage() {
  const router = useRouter();
  const { data } = usePartnerProfile();
  const profile = data?.profile;

  const { mutate, isPending } = useUpdatePartnerProfessional();

  const [form, setForm] = useState({
    yearsOfExperience: 0,
    expertise: "",
    serviceCategories: [] as ServiceCategory[],
    preferredLocations: [] as string[],
  });

  useEffect(() => {
    if (!profile) return;

    setForm({
      yearsOfExperience: profile.yearsOfExperience || 0,
      expertise: profile.expertise || "",
      serviceCategories: profile.serviceCategories || [],
      preferredLocations: profile.preferredLocations || [],
    });
  }, [profile]);

  function toggleCategory(category: ServiceCategory) {
    setForm((prev) => ({
      ...prev,
      serviceCategories: prev.serviceCategories.includes(category)
        ? prev.serviceCategories.filter((c) => c !== category)
        : [...prev.serviceCategories, category],
    }));
  }

  function handleSubmit() {
    mutate(
      {
        yearsOfExperience: form.yearsOfExperience,
        expertise: form.expertise,
        serviceCategories: form.serviceCategories,
        preferredLocations: form.preferredLocations,
      },
      {
        onSuccess: () => router.push("/partner/profile"),
      }
    );
  }

  return (
    <div className="max-w-3xl mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>Update Professional Information</CardTitle>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label>Years of Experience</Label>
            <Input
              type="number"
              value={form.yearsOfExperience}
              onChange={(e) =>
                setForm({
                  ...form,
                  yearsOfExperience: Number(e.target.value),
                })
              }
            />
          </div>

          <div className="space-y-2">
            <Label>Expertise</Label>
            <Input
              value={form.expertise}
              onChange={(e) =>
                setForm({ ...form, expertise: e.target.value })
              }
            />
          </div>

          <div className="space-y-2">
            <Label>Service Categories</Label>
            <div className="grid grid-cols-2 gap-3 mt-2">
              {SERVICE_CATEGORIES.map((cat) => (
                <label
                  key={cat}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <Checkbox
                    checked={form.serviceCategories.includes(cat)}
                    onCheckedChange={() => toggleCategory(cat)}
                  />
                  <span>{cat}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Preferred Locations (comma separated)</Label>
            <Input
              value={form.preferredLocations.join(", ")}
              onChange={(e) =>
                setForm({
                  ...form,
                  preferredLocations: e.target.value
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
            />
          </div>

          <Button onClick={handleSubmit} disabled={isPending}>
            {isPending ? "Saving..." : "Save Changes"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
