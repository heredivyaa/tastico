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
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
    queryFn: async () => cityService.get(id),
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
    mutationFn: () => {
      const { image, ...rest } = form;
      const payload: any = { ...rest };

      // Prevent uploading existing URL as new image
      if (image && image.startsWith("data:image")) {
        payload.image = image;
      }

      return cityService.update(id, payload);
    },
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
      setForm((prev) => ({
        ...prev,
        image: reader.result as string,
      }));
    reader.readAsDataURL(file);
  }

  /* ---------------- STATES ---------------- */
  if (isLoading) {
    return (
      <p className="p-6 text-muted-foreground">
        Loading city details…
      </p>
    );
  }

  if (isError) {
    return (
      <p className="p-6 text-error-500">
        Error loading city
      </p>
    );
  }

  /* ---------------- UI ---------------- */
  return (
    <div className="flex justify-center mt-2 px-4 ">
      <Card className="w-full max-w-md bg-card border border-border rounded-2xl shadow-sm">
        <CardHeader className="space-y-1">
          <GoToBackButton />
          <CardTitle className="text-xl text-foreground">
            Edit City
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* CITY NAME */}
          <div className="space-y-1">
            <Label>City Name</Label>
            <Input
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />
          </div>

          {/* STATE */}
          <div className="space-y-1">
            <Label>State</Label>
            <select
              className="
                w-full rounded-md px-3 py-2 text-sm
                bg-background border border-border
                text-foreground
                focus:outline-none focus:ring-2 focus:ring-primary
              "
              value={form.state}
              onChange={(e) =>
                setForm({
                  ...form,
                  state: e.target.value as StateName,
                })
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

          {/* DISTRICT */}
          <div className="space-y-1">
            <Label>District</Label>
            <Input
              value={form.district}
              onChange={(e) =>
                setForm({ ...form, district: e.target.value })
              }
            />
          </div>

          {/* IMAGE */}
          <div className="space-y-1">
            <Label>City Image</Label>
            <Input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
            />
          </div>

          {/* PREVIEW */}
          {form.image && (
            <Image
              src={form.image}
              alt="City preview"
              width={160}
              height={100}
              className="rounded-lg border border-border object-cover"
            />
          )}

          {/* ACTION */}
          <Button
            className="w-full"
            disabled={isPending}
            onClick={() => updateCity()}
          >
            {isPending ? "Updating…" : "Update City"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
