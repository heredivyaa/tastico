"use client";

import { useState } from "react";
import GoToBackButton from "@/components/shared/GoToBackButton";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectItem,
  SelectContent,
} from "@/components/ui/select";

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

  /* ================= FORM STATE ================= */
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

  /* ================= UI ================= */
  return (
    <div className="mx-auto space-y-6">
      <div className="bg-card border border-border rounded-2xl  p-1 sm:p-4 space-y-6">
        <GoToBackButton />

        <h1 className="text-2xl font-semibold text-foreground">
          Ingredient Management
        </h1>

        {/* ================= EXCEL SYNC ================= */}
        <div className="border border-border rounded-xl p-4 space-y-2">
          <h2 className="font-medium text-foreground">
            Excel Sync
          </h2>

          <Input
            type="file"
            accept=".xlsx,.xls"
            onChange={(e) =>
              e.target.files && syncMutation.mutate(e.target.files[0])
            }
          />
        </div>

        {/* ================= FORM ================= */}
        <div className="border border-border rounded-xl p-4 space-y-4">
          <h2 className="font-medium text-foreground">
            {editingId ? "Update Ingredient" : "Add Ingredient"}
          </h2>

          <Input
            placeholder="Ingredient name"
            value={name}
            disabled={!!editingId}
            onChange={(e) => setName(e.target.value)}
          />

          <div className="flex gap-3">
            <Input
              type="number"
              placeholder="Base weight"
              value={baseWeight}
              onChange={(e) =>
                setBaseWeight(
                  e.target.value === ""
                    ? ""
                    : Number(e.target.value)
                )
              }
            />

            <Select
              value={baseUnit}
              onValueChange={(v) => setBaseUnit(v as Unit)}
            >
              <SelectTrigger className="w-24">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="GM">GM</SelectItem>
                <SelectItem value="ML">ML</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) =>
              setPrice(
                e.target.value === ""
                  ? ""
                  : Number(e.target.value)
              )
            }
          />

          <div className="flex gap-3">
            <Button onClick={submit}>
              {editingId ? "Update Ingredient" : "Add Ingredient"}
            </Button>

            {editingId && (
              <Button variant="outline" onClick={resetForm}>
                Cancel
              </Button>
            )}
          </div>
        </div>

        {/* ================= LIST ================= */}
        <div className="border border-border rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-muted">
              <tr>
                <th className="p-3 text-left text-muted-foreground">
                  Name
                </th>
                <th className="p-3 text-left text-muted-foreground">
                  Base
                </th>
                <th className="p-3 text-left text-muted-foreground">
                  Price
                </th>
                <th className="p-3 text-left text-muted-foreground">
                  Status
                </th>
                <th className="p-3 text-left text-muted-foreground">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {ingredients.map((ing: any) => (
                <tr
                  key={ing.id}
                  className="border-t border-border hover:bg-muted/50 transition"
                >
                  <td className="p-3 font-medium text-foreground">
                    {ing.name}
                  </td>

                  <td className="p-3">
                    {ing.baseWeight} {ing.baseUnit}
                  </td>

                  <td className="p-3">
                    ₹{ing.price}
                  </td>

                  <td className="p-3">
                    <span
                      className={
                        ing.isActive
                          ? "text-success-500"
                          : "text-error-500"
                      }
                    >
                      {ing.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>

                  <td className="p-3 space-x-3">
                    <button
                      onClick={() => {
                        setEditingId(ing.id);
                        setName(ing.name);
                        setBaseUnit(ing.baseUnit);
                        setBaseWeight(ing.baseWeight);
                        setPrice(ing.price);
                      }}
                      className="text-primary hover:underline"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() =>
                        toggleMutation.mutate(ing.id)
                      }
                      className="text-warning-500 hover:underline"
                    >
                      {ing.isActive ? "Deactivate" : "Activate"}
                    </button>
                  </td>
                </tr>
              ))}

              {!isLoading && ingredients.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="p-6 text-center text-muted-foreground"
                  >
                    No ingredients found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
