"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useAddCuisine } from "@/hooks/admin/menu/useAddCuisine";

export default function AddCuisinePage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [image, setImage] = useState<string | null>(null);

  const { mutate: addCuisine, isPending } = useAddCuisine();

  /* ================= IMAGE ================= */

  function handleImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => setImage(reader.result as string);
    reader.readAsDataURL(file);
  }

  /* ================= SUBMIT ================= */

  function handleSubmit() {
    if (!name || !image) {
      return;
    }

    addCuisine(
      { name, image },
      {
        onSuccess: () => {
          setName("");
          setImage(null);
          router.back();
        },
      }
    );
  }

  return (
    <div className="p-4 sm:p-6 max-w-lg mx-auto space-y-4
      bg-card border border-border rounded-2xl shadow-sm">

      {/* BACK */}
      <button
        onClick={() => router.back()}
        className="text-sm text-muted-foreground hover:underline"
      >
        ← Go Back
      </button>

      <h2 className="text-lg sm:text-xl font-semibold text-foreground">
        Add Cuisine
      </h2>

      {/* NAME */}
      <Input
        placeholder="Cuisine Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      {/* IMAGE */}
      <Input
        type="file"
        accept="image/*"
        onChange={handleImage}
      />

      {/* PREVIEW */}
      {image && (
        <div className="relative w-full max-w-xs">
          <img
            src={image}
            alt="Cuisine Preview"
            className="w-full h-40 object-cover rounded-lg
              border border-border"
          />

          <button
            type="button"
            onClick={() => setImage(null)}
            className="absolute top-2 right-2
              bg-black/70 text-white rounded-full p-1
              hover:bg-black"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* ACTION */}
      <Button
        onClick={handleSubmit}
        disabled={isPending}
        className="w-full sm:w-auto"
      >
        {isPending ? "Creating..." : "Create Cuisine"}
      </Button>
    </div>
  );
}
