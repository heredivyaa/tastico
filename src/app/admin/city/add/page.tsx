"use client";

import { useState } from "react";
import Image from "next/image";
import { cityService } from "@/services/city.service";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { STATE_NAMES, StateName } from "@/types/prisma-enums";

export default function AddCityPage() {
  const [name, setName] = useState("");
  const [state, setState] = useState<StateName | "">("");
  const [district, setDistrict] = useState("");
  const [image, setImage] = useState<string>("");

  // ------------------
  // IMAGE HANDLER
  // ------------------
  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => setImage(reader.result as string);
    reader.readAsDataURL(file);
  }

  // ------------------
  // SUBMIT
  // ------------------
  async function handleSubmit() {
    if (!name || !state || !district) {
      alert("All fields are required");
      return;
    }

    try {
      await cityService.create({
        name: name.trim(),
        state,
        district: district.trim(),
        image: image || null,
      });

      alert("City added successfully!");

      setName("");
      setState("");
      setDistrict("");
      setImage("");
    } catch (err: any) {
      alert(err?.response?.data?.error || "Failed to add city");
    }
  }

  return (
    <div className="p-6 max-w-lg mx-20 bg-amber-100">
      <h2 className="text-xl font-semibold mb-4">Add City</h2>

      {/* City Name */}
      <Input
        placeholder="City Name"
        className="mb-4"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      {/* State Dropdown */}
      <select
        className="w-full border rounded px-3 py-2 mb-4"
        value={state}
        onChange={(e) => setState(e.target.value as StateName)}
      >
        <option value="">Select State</option>
        {STATE_NAMES.map((s) => (
          <option key={s} value={s}>
            {s.replace(/([A-Z])/g, " $1").trim()}
          </option>
        ))}
      </select>

      {/* District */}
      <Input
        placeholder="District"
        className="mb-4"
        value={district}
        onChange={(e) => setDistrict(e.target.value)}
      />

      {/* Image Upload */}
      <Input
        type="file"
        accept="image/*"
        className="mb-4"
        onChange={handleImageChange}
      />

      {/* Image Preview */}
      {image && (
        <Image
          src={image}
          alt="City preview"
          width={112}
          height={80}
          className="object-cover mb-4 rounded border"
        />
      )}

      <Button onClick={handleSubmit}>Add City</Button>
    </div>
  );
}
