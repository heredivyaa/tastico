"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useQuery, useMutation } from "@tanstack/react-query";
import Image from "next/image";
import { toast } from "react-toastify";

import { cityService } from "@/services/city.service";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { STATE_NAMES, StateName } from "@/types/prisma-enums";
import GoToBackButton from "@/components/shared/GoToBackButton";

/* ---------------- TYPES ---------------- */
type CityResponse = {
  city: {
    name: string;
    state: StateName;
    district: string;
    image?: { url?: string } | string;
  };
};

export default function EditCityPage() {
  const { id }: any = useParams();
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    state: "",
    district: "",
    image: "",
  });

  /* ---------------- FETCH CITY ---------------- */
  const { data, isLoading, isError } = useQuery<CityResponse>({
    queryKey: ["city", id],
    queryFn: async () => {
      return await cityService.get(id);
    },
    enabled: !!id,
  });

  /* ---------------- SET FORM ---------------- */
  useEffect(() => {
    if (!data) return;

    const city = data.city;

    setForm({
      name: city.name || "",
      state: city.state || "",
      district: city.district || "",
      image:
        typeof city.image === "string"
          ? city.image
          : city.image?.url || "",
    });
  }, [data]);

  /* ---------------- UPDATE ---------------- */
  const { mutate: updateCity, isPending } = useMutation({
    mutationFn: () => cityService.update(id, form),
    onSuccess: () => {
      toast.success("City updated successfully");
      router.back();
    },
    onError: () => toast.error("Failed to update city"),
  });

  /* ---------------- IMAGE ---------------- */
  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () =>
      setForm((prev) => ({ ...prev, image: reader.result as string }));
    reader.readAsDataURL(file);
  }

  if (isLoading) return <p className="p-6">Loading...</p>;
  if (isError) return <p className="p-6 text-red-500">Error loading city</p>;

  return (
    <div className="flex items-center justify-center mt-10 px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <GoToBackButton />
          <CardTitle>Edit City</CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          <div>
            <Label>City Name</Label>
            <Input
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />
          </div>

          <div className="space-y-1">
            <Label>State</Label>
            <select
              className="w-full border rounded-md px-3 py-2"
              value={form.state}
              onChange={(e) =>
                setForm({ ...form, state: e.target.value as StateName })
              }
            >
              <option value="">Select state</option>
              {STATE_NAMES.map((s) => (
                <option key={s} value={s}>
                  {s.replace(/([A-Z])/g, " $1").trim()}
                </option>
              ))}
            </select>
          </div>

          <div>
            <Label>District</Label>
            <Input
              value={form.district}
              onChange={(e) =>
                setForm({ ...form, district: e.target.value })
              }
            />
          </div>

          <div>
            <Label>City Image</Label>
            <Input type="file" accept="image/*" onChange={handleImageChange} />
          </div>

          {form.image && (
            <Image
              src={form.image}
              alt="City preview"
              width={120}
              height={80}
              className="rounded border object-cover"
            />
          )}

          <Button
            className="w-full"
            disabled={isPending}
            onClick={() => updateCity()}
          >
            {isPending ? "Updating..." : "Update City"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
