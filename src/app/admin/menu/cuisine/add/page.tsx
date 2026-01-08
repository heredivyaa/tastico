"use client";

import { useState } from "react";
import { cuisineService } from "@/services/cuisine.service";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

export default function AddCuisinePage() {
  const router=useRouter();
  const [name, setName] = useState("");
  const [image, setImage] = useState<string | null>(null);

  function handleImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => setImage(reader.result as string);
    reader.readAsDataURL(file);
  }

  async function handleSubmit() {
    if (!name || !image) {
      alert("Please provide name and image");
      return;
    }

    try{
      await cuisineService.add({ name, image });
    setName("");
    setImage(null);
    toast.success('Cuisine Added successfully')
    }catch(error){
      toast.error('Something Went Worng');
    }
  }

  return (
    <div className="p-4 sm:p-6 max-w-lg mx-auto bg-white rounded-2xl shadow space-y-4">
      <button
        onClick={() => router.back()}
        className="text-sm text-gray-600 hover:underline"
      >
        ← Go Back
      </button>
      <h2 className="text-lg sm:text-xl font-semibold">
        Add Cuisine
      </h2>

      {/* NAME */}
      <Input
        placeholder="Cuisine Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      {/* IMAGE UPLOAD */}
      <Input
        type="file"
        accept="image/*"
        onChange={handleImage}
      />

      {/* IMAGE PREVIEW */}
      {image && (
        <div className="relative w-full max-w-xs">
          <img
            src={image}
            alt="Cuisine Preview"
            className="w-full h-40 object-cover rounded-lg border"
          />

          {/* REMOVE IMAGE */}
          <button
            type="button"
            onClick={() => setImage(null)}
            className="absolute top-2 right-2 bg-black/70 text-white rounded-full p-1 hover:bg-black"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* ACTION */}
      <Button className="w-full sm:w-auto" onClick={handleSubmit}>
        Create Cuisine
      </Button>
    </div>
  );
}
