"use client";

import { useState } from "react";
import { cuisineService } from "@/services/cuisine.service";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function AddCuisinePage() {
  const [name, setName] = useState("");
  const [image, setImage] = useState("");

  async function handleImage(e: any) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => setImage(reader.result as string);
    reader.readAsDataURL(file);
  }

  async function handleSubmit() {
    await cuisineService.add({ name, image });
    alert("Cuisine added!");
  }

  return (
    <div className="p-6 max-w-lg">
      <h2 className="text-xl font-semibold mb-4">Add Cuisine</h2>

      <Input
        placeholder="Cuisine Name"
        className="mb-4"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <Input type="file" accept="image/*" className="mb-4" onChange={handleImage} />

      {image && <img src={image} className="w-28 h-20 rounded border mb-4" />}

      <Button onClick={handleSubmit}>Create Cuisine</Button>
    </div>
  );
}
