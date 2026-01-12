"use client";

import { useState } from "react";
import GoToBackButton from "@/components/shared/GoToBackButton";

import { useIngredientList } from "@/hooks/admin/ingredient/useIngredientList";
import { useAddIngredient } from "@/hooks/admin/ingredient/useAddIngredient";
import { useUpdateIngredient } from "@/hooks/admin/ingredient/useUpdateIngredient";
import { useToggleIngredientActive } from "@/hooks/admin/ingredient/useToggleIngredientActive";
import { useIngredientSync } from "@/hooks/admin/ingredient/useIngredientSync";

type Unit = "GM" | "ML";

export default function IngredientAdminPage() {
  const { data: ingredients = [], isLoading } = useIngredientList();

  const addMutation = useAddIngredient();
  const updateMutation = useUpdateIngredient();
  const toggleMutation = useToggleIngredientActive();
  const syncMutation = useIngredientSync();

  // FORM STATE
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [baseUnit, setBaseUnit] = useState<Unit>("GM");
  const [baseWeight, setBaseWeight] = useState<number | "">("");
  const [price, setPrice] = useState<number | "">("");

  const resetForm = () => {
    setEditingId(null);
    setName("");
    setBaseUnit("GM");
    setBaseWeight("");
    setPrice("");
  };

  const submit = () => {
    if (!name || !baseWeight || !price) return;

    if (editingId) {
      updateMutation.mutate({
        id: editingId,
        baseUnit,
        baseWeight,
        price,
      });
    } else {
      addMutation.mutate({
        name,
        baseUnit,
        baseWeight,
        price,
      });
    }

    resetForm();
  };

  return (
    <div className="p-4 space-y-6 bg-white rounded-2xl">
      <GoToBackButton />
      <h1 className="text-2xl font-semibold">Ingredient Management</h1>

      {/* EXCEL SYNC */}
      <div className="border rounded p-4">
        <h2 className="font-medium mb-2">Excel Sync</h2>
        <input
          type="file"
          accept=".xlsx,.xls"
          onChange={(e) =>
            e.target.files && syncMutation.mutate(e.target.files[0])
          }
        />
      </div>

      {/* FORM */}
      <div className="border rounded p-4 space-y-4">
        <h2 className="font-medium">
          {editingId ? "Update Ingredient" : "Add Ingredient"}
        </h2>

        <input
          placeholder="Ingredient name"
          value={name}
          disabled={!!editingId}
          onChange={(e) => setName(e.target.value)}
          className="w-full border p-2 rounded disabled:bg-gray-100"
        />

        <div className="flex gap-3">
          <input
            type="number"
            placeholder="Base weight"
            value={baseWeight}
            onChange={(e) => setBaseWeight(Number(e.target.value))}
            className="border p-2 rounded w-full"
          />

          <select
            value={baseUnit}
            onChange={(e) => setBaseUnit(e.target.value as Unit)}
            className="border p-2 rounded"
          >
            <option value="GM">GM</option>
            <option value="ML">ML</option>
          </select>
        </div>

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
          className="w-full border p-2 rounded"
        />

        <div className="flex gap-3">
          <button
            onClick={submit}
            className="bg-black text-white px-4 py-2 rounded"
          >
            {editingId ? "Update Ingredient" : "Add Ingredient"}
          </button>

          {editingId && (
            <button onClick={resetForm} className="border px-4 py-2 rounded">
              Cancel
            </button>
          )}
        </div>
      </div>

      {/* LIST */}
      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Base</th>
            <th className="p-2 border">Price</th>
            <th className="p-2 border">Status</th>
            <th className="p-2 border">Action</th>
          </tr>
        </thead>

        <tbody>
          {ingredients.map((ing: any) => (
            <tr key={ing.id}>
              <td className="p-2 border">{ing.name}</td>
              <td className="p-2 border">
                {ing.baseWeight} {ing.baseUnit}
              </td>
              <td className="p-2 border">₹{ing.price}</td>
              <td className="p-2 border">
                {ing.isActive ? "Active" : "Inactive"}
              </td>
              <td className="p-2 border space-x-3">
                <button
                  onClick={() => {
                    setEditingId(ing.id);
                    setName(ing.name);
                    setBaseUnit(ing.baseUnit);
                    setBaseWeight(ing.baseWeight);
                    setPrice(ing.price);
                  }}
                  className="text-blue-600 hover:underline"
                >
                  Edit
                </button>

                <button
                  onClick={() => toggleMutation.mutate(ing.id)}
                  className="text-orange-600 hover:underline"
                >
                  {ing.isActive ? "Deactivate" : "Activate"}
                </button>
              </td>
            </tr>
          ))}

          {!isLoading && ingredients.length === 0 && (
            <tr>
              <td colSpan={5} className="p-4 text-center text-gray-500">
                No ingredients found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
