"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

import GoToBackButton from "@/components/shared/GoToBackButton";
import { useCreateCoupon } from "@/hooks/admin/offers-coupons/useCreateCoupon";

// shadcn/ui
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";

export default function CreateCouponPage() {
  const router = useRouter();
  const { mutate, isPending } = useCreateCoupon();

  const [form, setForm] = useState({
    code: "",
    description: "",
    discountType: "PERCENTAGE",
    discountValue: "",
    minAmount: "",
    maxUsagePerUser: "",
    expiryDate: "",
  });

  const submit = () => {
    if (!form.code || !form.discountValue || !form.expiryDate) {
      toast.error("Please fill all required fields");
      return;
    }

    mutate(
      {
        code: form.code.trim(),
        description: form.description || undefined,
        discountType: form.discountType as "PERCENTAGE" | "FLAT",
        discountValue: Number(form.discountValue),
        minAmount: form.minAmount ? Number(form.minAmount) : null,
        maxUsagePerUser: form.maxUsagePerUser
          ? Number(form.maxUsagePerUser)
          : null,
        expiryDate: form.expiryDate,
      },
      {
        onSuccess: () => {
          toast.success("Coupon created successfully");
          router.push("/admin/offers-coupons");
        },
      }
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <Card className="w-full max-w-3xl border border-border rounded-2xl">
        {/* ================= HEADER ================= */}
        <CardHeader className="border-b border-border space-y-2">
          <div className="flex items-center gap-3">
            <GoToBackButton />
            <div>
              <CardTitle>Create Coupon</CardTitle>
              <CardDescription>
                Configure discount rules for users
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        {/* ================= FORM ================= */}
        <CardContent className="space-y-6 pt-6">
          {/* Coupon Code */}
          <div className="space-y-1">
            <Label>
              Coupon Code <span className="text-error-500">*</span>
            </Label>
            <Input
              placeholder="COOK10"
              value={form.code}
              onChange={(e) =>
                setForm({ ...form, code: e.target.value.toUpperCase() })
              }
            />
          </div>

          {/* Description */}
          <div className="space-y-1">
            <Label>Description</Label>
            <Textarea
              rows={3}
              placeholder="Short internal description"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
            />
          </div>

          {/* Discount */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <Label>Discount Type</Label>
              <Select
                value={form.discountType}
                onValueChange={(v) =>
                  setForm({ ...form, discountType: v })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-primary-foreground">
                  <SelectItem value="PERCENTAGE">
                    Percentage (%)
                  </SelectItem>
                  <SelectItem value="FLAT">
                    Flat Amount (₹)
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1">
              <Label>
                Discount Value <span className="text-error-500">*</span>
              </Label>
              <Input
                type="number"
                placeholder="10"
                value={form.discountValue}
                onChange={(e) =>
                  setForm({ ...form, discountValue: e.target.value })
                }
              />
            </div>
          </div>

          {/* Limits */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <Label>Minimum Order Amount</Label>
              <Input
                type="number"
                placeholder="₹500"
                value={form.minAmount}
                onChange={(e) =>
                  setForm({ ...form, minAmount: e.target.value })
                }
              />
            </div>

            <div className="space-y-1">
              <Label>Max Usage Per User</Label>
              <Input
                type="number"
                placeholder="1"
                value={form.maxUsagePerUser}
                onChange={(e) =>
                  setForm({
                    ...form,
                    maxUsagePerUser: e.target.value,
                  })
                }
              />
            </div>
          </div>

          {/* Expiry */}
          <div className="space-y-1">
            <Label>
              Expiry Date <span className="text-error-500">*</span>
            </Label>
            <Input
              type="date"
              value={form.expiryDate}
              onChange={(e) =>
                setForm({ ...form, expiryDate: e.target.value })
              }
            />
          </div>
        </CardContent>

        {/* ================= FOOTER ================= */}
        <CardFooter className="border-t border-border flex justify-end gap-3">
          <Button
            variant="outline"
            onClick={() => router.back()}
          >
            Cancel
          </Button>

          <Button
            onClick={submit}
            disabled={isPending}
          >
            {isPending ? "Creating..." : "Create Coupon"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
