"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import GoToBackButton from "@/components/shared/GoToBackButton";
import { X } from "lucide-react";
import { useCuisine, useUpdateCuisine } from "@/hooks/admin/menu/useCuisine";



export default function EditCuisinePage() {
  const { id } = useParams<{ id: string }>();

  const { data, isLoading, isError } = useCuisine(id);
  const updateMutation = useUpdateCuisine();

  const [form, setForm] = useState<{
    name: string;
    image: string | null;
  }>({
    name: "",
    image: null,
  });

  /* ---------------- SET FORM FROM QUERY ---------------- */
  useEffect(() => {
    if (data) {
      setForm({
        name: data.name,
        image: data.image?.url || null,
      });
    }
  }, [data]);

  function handleImage(e: React.ChangeEvent<HTMLInputElement>) {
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

  async function handleUpdate() {
    if (!form.name) {
      alert("Cuisine name is required");
      return;
    }

    updateMutation.mutate(
      { id, data: form },
      {
        onSuccess: () => {
          alert("Cuisine updated!");
        },
      }
    );
  }

  /* ---------------- STATES ---------------- */

  if (isLoading) {
    return <div className="p-6">Loading...</div>;
  }

  if (isError) {
    return (
      <div className="p-6 text-red-500">
        Failed to load cuisine
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 max-w-lg mx-auto bg-white rounded-2xl shadow space-y-4">
      <GoToBackButton />

      <h2 className="text-lg sm:text-xl font-semibold">
        Edit Cuisine
      </h2>

      {/* NAME */}
      <Input
        placeholder="Cuisine Name"
        value={form.name}
        onChange={(e) =>
          setForm((prev) => ({ ...prev, name: e.target.value }))
        }
      />

      {/* IMAGE INPUT */}
      <Input
        type="file"
        accept="image/*"
        onChange={handleImage}
      />

      {/* IMAGE PREVIEW */}
      {form.image && (
        <div className="relative w-full max-w-xs">
          <img
            src={form.image}
            alt="Cuisine Preview"
            className="w-full h-40 object-cover rounded-lg border"
          />

          <button
            type="button"
            onClick={() =>
              setForm((prev) => ({ ...prev, image: null }))
            }
            className="absolute top-2 right-2 bg-black/70 text-white rounded-full p-1 hover:bg-black"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* ACTION */}
      <Button
        className="w-full sm:w-auto"
        onClick={handleUpdate}
        disabled={updateMutation.isPending}
      >
        {updateMutation.isPending
          ? "Updating..."
          : "Update Cuisine"}
      </Button>
    </div>
  );
}
