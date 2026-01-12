"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import GoToBackButton from "@/components/shared/GoToBackButton";

// ✅ TanStack hooks
import { useMenuIngredients } from "@/hooks/admin/ingredient/useMenuIngredients";
import { useActiveIngredients } from "@/hooks/admin/ingredient/useActiveIngredients";
import { useAddMenuIngredient } from "@/hooks/admin/ingredient/useAddMenuIngredient";
import { useRemoveMenuIngredient } from "@/hooks/admin/ingredient/useRemoveMenuIngredient";

type IngredientUnit = "GM" | "ML";

export default function MenuIngredientsPage() {
  const { menuItemId } = useParams<{ menuItemId: string }>();

  // ============================
  // STATE
  // ============================
  const [ingredientId, setIngredientId] = useState("");
  const [quantity, setQuantity] = useState<number | "">("");
  const [unit, setUnit] = useState<IngredientUnit>("GM");

  // ============================
  // QUERIES
  // ============================
  const {
    data: menuIngredients = [],
    isLoading: menuLoading,
  } = useMenuIngredients(menuItemId);

  const {
    data: allIngredients = [],
    isLoading: ingredientLoading,
  } = useActiveIngredients();

  // ============================
  // MUTATIONS
  // ============================
  const addIngredientMutation = useAddMenuIngredient();
  const removeIngredientMutation = useRemoveMenuIngredient();

  // ============================
  // HANDLERS
  // ============================
  const addIngredient = () => {
    if (!ingredientId || !quantity) return;

    addIngredientMutation.mutate(
      {
        menuItemId,
        ingredientId,
        quantity: Number(quantity),
        unit,
      },
      {
        onSuccess: () => {
          setIngredientId("");
          setQuantity("");
          setUnit("GM");
        },
      }
    );
  };

  const removeIngredient = (ingredientId: string) => {
    removeIngredientMutation.mutate({
      menuItemId,
      ingredientId,
    });
  };

  return (
    <div className="p-2 space-y-4 bg-white rounded-2xl">
      <GoToBackButton />
      <h1 className="text-2xl font-semibold">Menu Ingredients</h1>

      {/* ============================
          INGREDIENT LIST
      ============================ */}
      <div className="space-y-3">
        {menuLoading && (
          <p className="text-sm text-gray-500">Loading ingredients...</p>
        )}

        {!menuLoading && menuIngredients.length === 0 && (
          <p className="text-sm text-gray-500">
            No ingredients added yet.
          </p>
        )}

        {menuIngredients.map((item: any) => (
          <div
            key={item.id}
            className="flex justify-between items-center border rounded p-3"
          >
            <div>
              <p className="font-medium">{item.ingredient.name}</p>
              <p className="text-sm text-gray-500">
                {item.quantity} {item.unit}
              </p>
            </div>

            <button
              onClick={() => removeIngredient(item.ingredient.id)}
              disabled={removeIngredientMutation.isPending}
              className="text-red-600 text-sm hover:underline disabled:opacity-50"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      {/* ============================
          ADD INGREDIENT FORM
      ============================ */}
      <div className="border rounded p-4 space-y-4">
        <h2 className="font-semibold">Add Ingredient</h2>

        <select
          value={ingredientId}
          onChange={(e) => setIngredientId(e.target.value)}
          className="w-full border rounded p-2"
        >
          <option value="">Select Ingredient</option>

          {ingredientLoading && (
            <option disabled>Loading...</option>
          )}

          {allIngredients.map((ing: any) => (
            <option key={ing.id} value={ing.id}>
              {ing.name}
            </option>
          ))}
        </select>

        <div className="flex gap-3">
          <input
            type="number"
            placeholder="Quantity"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            className="flex-1 border rounded p-2"
          />

          <select
            value={unit}
            onChange={(e) => setUnit(e.target.value as IngredientUnit)}
            className="border rounded p-2"
          >
            <option value="GM">GM</option>
            <option value="ML">ML</option>
          </select>
        </div>

        <button
          onClick={addIngredient}
          disabled={addIngredientMutation.isPending}
          className="bg-black text-white px-4 py-2 rounded disabled:opacity-50"
        >
          {addIngredientMutation.isPending
            ? "Adding..."
            : "Add Ingredient"}
        </button>
      </div>
    </div>
  );
}
