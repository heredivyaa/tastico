"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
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
import { toast } from "react-toastify";

// ✅ TanStack hooks
import { useMenuIngredients } from "@/hooks/admin/ingredient/useMenuIngredients";
import { useActiveIngredients } from "@/hooks/admin/ingredient/useActiveIngredients";
import { useAddMenuIngredient } from "@/hooks/admin/ingredient/useAddMenuIngredient";
import { useRemoveMenuIngredient } from "@/hooks/admin/ingredient/useRemoveMenuIngredient";

type IngredientUnit = "GM" | "ML";

export default function MenuIngredientsPage() {
  const { menuItemId } = useParams<{ menuItemId: string }>();

  /* ================= STATE ================= */
  const [ingredientId, setIngredientId] = useState("");
  const [quantity, setQuantity] = useState<number | "">("");
  const [unit, setUnit] = useState<IngredientUnit>("GM");

  /* ================= QUERIES ================= */
  const {
    data: menuIngredients = [],
    isLoading: menuLoading,
  } = useMenuIngredients(menuItemId);

  const {
    data: allIngredients = [],
    isLoading: ingredientLoading,
  } = useActiveIngredients();

  /* ================= MUTATIONS ================= */
  const addIngredientMutation = useAddMenuIngredient();
  const removeIngredientMutation = useRemoveMenuIngredient();

  /* ================= HANDLERS ================= */
  const addIngredient = () => {
    if (!ingredientId || !quantity) {
      toast.error("Please select ingredient and quantity");
      return;
    }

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

  /* ================= UI ================= */
  return (
    <div className="p-4 max-w-2xl mx-auto space-y-4">
      <div className="bg-card border border-border rounded-2xl p-4 space-y-4">
        <GoToBackButton />

        <h1 className="text-2xl font-semibold text-foreground">
          Menu Ingredients
        </h1>

        {/* ================= INGREDIENT LIST ================= */}
        <div className="space-y-3">
          {menuLoading && (
            <p className="text-sm text-muted-foreground">
              Loading ingredients…
            </p>
          )}

          {!menuLoading && menuIngredients.length === 0 && (
            <p className="text-sm text-muted-foreground">
              No ingredients added yet.
            </p>
          )}

          {menuIngredients.map((item: any) => (
            <div
              key={item.id}
              className="flex items-center justify-between
                border border-border rounded-lg p-3"
            >
              <div>
                <p className="font-medium text-foreground">
                  {item.ingredient.name}
                </p>
                <p className="text-sm text-muted-foreground">
                  {item.quantity} {item.unit}
                </p>
              </div>

              <Button
                variant="ghost"
                size="sm"
                disabled={removeIngredientMutation.isPending}
                onClick={() =>
                  removeIngredient(item.ingredient.id)
                }
                className="text-error-500 hover:text-error-500"
              >
                Remove
              </Button>
            </div>
          ))}
        </div>

        {/* ================= ADD INGREDIENT ================= */}
        <div className="border border-border rounded-xl p-4 space-y-4">
          <h2 className="font-semibold text-foreground">
            Add Ingredient
          </h2>

          {/* INGREDIENT SELECT */}
          <Select
            value={ingredientId}
            onValueChange={setIngredientId}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select Ingredient" />
            </SelectTrigger>
            <SelectContent className="bg-primary-foreground">
              {ingredientLoading && (
                <SelectItem value="loading" disabled>
                  Loading…
                </SelectItem>
              )}

              {allIngredients.map((ing: any) => (
                <SelectItem key={ing.id} value={ing.id}>
                  {ing.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* QUANTITY + UNIT */}
          <div className="flex gap-3">
            <Input
              type="number"
              placeholder="Quantity"
              value={quantity}
              onChange={(e) =>
                setQuantity(
                  e.target.value === ""
                    ? ""
                    : Number(e.target.value)
                )
              }
            />

            <Select
              value={unit}
              onValueChange={(v) =>
                setUnit(v as IngredientUnit)
              }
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

          {/* ACTION */}
          <Button
            onClick={addIngredient}
            disabled={addIngredientMutation.isPending}
          >
            {addIngredientMutation.isPending
              ? "Adding…"
              : "Add Ingredient"}
          </Button>
        </div>
      </div>
    </div>
  );
}
