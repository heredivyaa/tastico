"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { partnerService } from "@/services/partner.service";
import { userService } from "@/services/user.service";

const SERVICE_CATEGORIES = [
  "CHEF",
  "COOK",
  "BARTENDER",
  "WAITER",
  "CLEANER",
];

export default function Step2Page() {
  const router = useRouter();

  const [profileId, setProfileId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    yearsOfExperience: "",
    expertise: "",
    serviceCategories: [] as string[],
    preferredLocations: [] as string[],
  });

  // ===============================
  // LOAD PROFILE ID (STEP-0 RESUME)
  // ===============================
  useEffect(() => {
    async function loadStatus() {
      try {
        const status = await userService.getApplyPartnerStatus();
        console.log('Status: ',status);
        setProfileId(status.data.profileId);
      } catch {
        alert("Unable to load application status");
      }
    }

    loadStatus();
  }, []);

  // ===============================
  // CATEGORY TOGGLE
  // ===============================
  const toggleCategory = (cat: string) => {
    setForm((prev) => ({
      ...prev,
      serviceCategories: prev.serviceCategories.includes(cat)
        ? prev.serviceCategories.filter((c) => c !== cat)
        : [...prev.serviceCategories, cat],
    }));
  };

  // ===============================
  // SUBMIT
  // ===============================
  const submit = async () => {
    if (!profileId) {
      alert("Partner profile not found. Restart application.");
      return;
    }

    if (!form.yearsOfExperience || Number(form.yearsOfExperience) <= 0) {
      alert("Please enter valid experience");
      return;
    }

    if (!form.expertise.trim()) {
      alert("Please enter your expertise");
      return;
    }

    if (form.serviceCategories.length === 0) {
      alert("Select at least one service category");
      return;
    }

    setLoading(true);

    try {
      await userService.saveBasicDetails(profileId, {
        yearsOfExperience: Number(form.yearsOfExperience),
        expertise: form.expertise.trim(),
        serviceCategories: form.serviceCategories,
        preferredLocations: form.preferredLocations,
      });

      // ✅ CORRECT ROUTE
      router.push(`/user/apply-for-partner/address-skills/${profileId}`);
    } catch {
      alert("Failed to save details");
    } finally {
      setLoading(false);
    }
  };

  // ===============================
  // UI
  // ===============================
  return (
    <div className="max-w-xl mx-auto p-6 space-y-6">
      <h1 className="text-xl font-bold">Partner Basic Details</h1>

      {/* EXPERIENCE */}
      <div>
        <label className="text-sm font-medium">Years of Experience</label>
        <Input
          type="number"
          value={form.yearsOfExperience}
          onChange={(e) =>
            setForm({ ...form, yearsOfExperience: e.target.value })
          }
          placeholder="e.g. 5"
        />
      </div>

      {/* EXPERTISE */}
      <div>
        <label className="text-sm font-medium">Expertise</label>
        <Input
          value={form.expertise}
          onChange={(e) =>
            setForm({ ...form, expertise: e.target.value })
          }
          placeholder="North Indian, Continental, Bartending..."
        />
      </div>

      {/* SERVICE CATEGORIES */}
      <div>
        <label className="text-sm font-medium mb-2 block">
          Service Categories
        </label>
        <div className="flex flex-wrap gap-2">
          {SERVICE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => toggleCategory(cat)}
              className={`px-3 py-1 rounded-full border text-sm transition ${
                form.serviceCategories.includes(cat)
                  ? "bg-black text-white"
                  : "bg-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* PREFERRED LOCATIONS */}
      <div>
        <label className="text-sm font-medium">
          Preferred Locations (comma separated)
        </label>
        <Input
          placeholder="Delhi, Noida, Gurgaon"
          onChange={(e) =>
            setForm({
              ...form,
              preferredLocations: e.target.value
                .split(",")
                .map((v) => v.trim())
                .filter(Boolean),
            })
          }
        />
      </div>

      {/* ACTION */}
      <Button onClick={submit} disabled={loading} className="w-full">
        {loading ? "Saving..." : "Save & Continue"}
      </Button>
    </div>
  );
}
