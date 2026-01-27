"use client";

import { useState } from "react";
import Image from "next/image";
import { cityService } from "@/services/city.service";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { STATE_NAMES, StateName } from "@/types/prisma-enums";
import { toast } from "react-toastify";
import GoToBackButton from "@/components/shared/GoToBackButton";

export default function AddCityPage() {
  const [name, setName] = useState("");
  const [state, setState] = useState<StateName | "">("");
  const [district, setDistrict] = useState("");
  const [image, setImage] = useState<string>("");

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => setImage(reader.result as string);
    reader.readAsDataURL(file);
  }

  async function handleSubmit() {
    if (!name || !state || !district) {
      toast.error("All fields are required");
      return;
    }

    try {
      await cityService.create({
        name: name.trim(),
        state,
        district: district.trim(),
        image: image || null,
      });

      setName("");
      setState("");
      setDistrict("");
      setImage("");
      toast.success("City added successfully!");
    } catch (err: any) {
      toast.error(err?.response?.data?.error || "Failed to add city");
    }
  }

  return (
    <div className="flex items-center justify-center px-2 mt-10">
      <Card className="w-full max-w-md">
        <CardHeader>
          <GoToBackButton />
          <CardTitle>Add City</CardTitle>
        </CardHeader>

        <CardContent className="space-y-2">
          {/* City Name */}
          <div className="space-y-1">
            <Label>City Name</Label>
            <Input
              placeholder="Enter city name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          {/* State */}
          <div className="space-y-1">
            <Label>State</Label>
            <select
              className="w-full bg-primary-foreground border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"
              value={state}
              onChange={(e) => setState(e.target.value as StateName)}
            >
              <option value="">Select state</option>
              {STATE_NAMES.map((s) => (
                <option key={s} value={s}>
                  {s.replace(/([A-Z])/g, " $1").trim()}
                </option>
              ))}
            </select>
          </div>

          {/* District */}
          <div className="space-y-1">
            <Label>District</Label>
            <Input
              placeholder="Enter district"
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
            />
          </div>

          {/* Image Upload */}
          <div className="space-y-1">
            <Label>City Image (optional)</Label>
            <Input type="file" accept="image/*" onChange={handleImageChange} />
          </div>

          {/* Image Preview */}
          {image && (
            <div className="border rounded-md p-2 w-fit">
              <Image
                src={image}
                alt="City preview"
                width={120}
                height={80}
                className="object-cover rounded"
              />
            </div>
          )}

          <Button className="w-full" onClick={handleSubmit}>
            Add City
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
