"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import api from "@/lib/api";
import { useCities } from "@/hooks/useCities";
import { userService } from "@/services/user.service";
import { toast } from "react-toastify";
import { useMenuCuisines } from "@/hooks/admin/menu/useMenuItem";

import BasicInfoSection from "@/components/user/apply-for-partner/BasicInfoSection";
import CuisineSelector from "@/components/user/apply-for-partner/CuisineSelector";
import ServiceCategorySelector from "@/components/user/apply-for-partner/ServiceCategorySelector";
import AddressSection from "@/components/user/apply-for-partner/AddressSection";
import SkillsSection from "@/components/user/apply-for-partner/SkillsSection";

const SERVICE_CATEGORIES = [
  "CHEF",
  "COOK",
  "BARTENDER",
  "WAITER",
  "CLEANER",
];

export default function PartnerDetailsPage() {
  const router = useRouter();
  const [profileId, setProfileId] = useState<string | null>(null);

  const { data } = useCities();
  const cities = data?.cities ?? [];

  const { data: cuisines = [] } = useMenuCuisines();

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    yearsOfExperience: "",
    expertise: "",
    serviceCategories: [] as string[],
    preferredLocations: [] as string[],
    address: {
      line1: "",
      pinCode: "",
      cityId: "",
    },
    skillDetail: "",
  });

  /* ---------------- SERVICE CATEGORY TOGGLE ---------------- */
  const toggleCategory = (cat: string) => {
    setForm((prev) => ({
      ...prev,
      serviceCategories: prev.serviceCategories.includes(cat)
        ? prev.serviceCategories.filter((c) => c !== cat)
        : [...prev.serviceCategories, cat],
    }));
  };

  /* ---------------- CUISINE TOGGLE ---------------- */
  const toggleCuisine = (name: string) => {
    setForm((prev) => {
      const list = prev.expertise
        ? prev.expertise.split(",").map((c) => c.trim())
        : [];

      const updated = list.includes(name)
        ? list.filter((c) => c !== name)
        : [...list, name];

      return {
        ...prev,
        expertise: updated.join(", "),
      };
    });
  };

  /* ---------------- LOAD PROFILE ID ---------------- */
  useEffect(() => {
    async function loadStatus() {
      try {
        const status = await userService.getApplyPartnerStatus();
        setProfileId(status.data.profileId);
      } catch {
        toast.error("Unable to load application status");
        router.push("/user/apply-for-partner/step-1");
      }
    }
    loadStatus();
  }, [router]);

  /* ---------------- SUBMIT ---------------- */
  const submit = async () => {
    if (!profileId) return;

    setLoading(true);
    try {
      await api.put(`/users/apply-for-partner/details/${profileId}`, {
        yearsOfExperience: Number(form.yearsOfExperience),
        expertise: form.expertise,
        serviceCategories: form.serviceCategories,
        preferredLocations: form.preferredLocations,
        addresses: [
          {
            type: "CURRENT",
            line1: form.address.line1,
            pinCode: Number(form.address.pinCode),
            cityId: form.address.cityId,
          },
        ],
        skills: [
          {
            category: form.serviceCategories[0],
            detail: form.skillDetail,
          },
        ],
      });

      router.push(`/user/apply-for-partner/kyc/${profileId}`);
    } catch {
      toast.error("Failed to save details");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-4 px-4">
      <div className="max-w-2xl mx-auto space-y-4 bg-gray-50 rounded-2xl p-2">

        {/* HEADER */}
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">
            Partner Details
          </h1>
          <p className="text-sm text-gray-500">
            Tell us about your experience and service details
          </p>
          <p className="text-sm text-gray-500">
            अपने अनुभव और अपनी सेवाओं का विवरण हमें बताइए।
          </p>
        </div>

        <BasicInfoSection
          yearsOfExperience={form.yearsOfExperience}
          onChange={(val) =>
            setForm({ ...form, yearsOfExperience: val })
          }
        />

        <CuisineSelector
          cuisines={cuisines}
          expertise={form.expertise}
          onChange={(val) =>
            setForm({ ...form, expertise: val })
          }
        />


        <ServiceCategorySelector
          categories={SERVICE_CATEGORIES}
          selected={form.serviceCategories}
          onToggle={toggleCategory}
        />

        <AddressSection
          address={form.address}
          cities={cities}
          onChange={(key, val) =>
            setForm({
              ...form,
              address: { ...form.address, [key]: val },
            })
          }
        />

        <SkillsSection
          value={form.skillDetail}
          category={form.serviceCategories[0]} // CHEF / COOK / CLEANER
          onChange={(val) =>
            setForm({ ...form, skillDetail: val })
          }
        />


        {/* ACTION */}
        <Button
          onClick={submit}
          disabled={loading}
          className="w-full h-11 rounded-xl"
        >
          {loading ? "Saving..." : "Save & Continue"}
        </Button>
      </div>
    </div>
  );
}
