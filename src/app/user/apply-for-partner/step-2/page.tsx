"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import api from "@/lib/api";
import { useCities } from "@/hooks/useCities";
import { userService } from "@/services/user.service";
import { toast } from "react-toastify";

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

  const toggleCategory = (cat: string) => {
    setForm((prev) => ({
      ...prev,
      serviceCategories: prev.serviceCategories.includes(cat)
        ? prev.serviceCategories.filter((c) => c !== cat)
        : [...prev.serviceCategories, cat],
    }));
  };

   useEffect(() => {
    async function loadStatus() {
      try {
        const status = await userService.getApplyPartnerStatus();
        console.log('Status: ',status);
        setProfileId(status.data.profileId);
      } catch {
        toast.error("Unable to load application status");
        router.push("/user/apply-for-partner/step-1");
      }
    }

    loadStatus();
  }, []);

  const submit = async () => {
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
      alert("Failed to save details");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className=" py-4 px-4">
      <div className="max-w-2xl mx-auto space-y-4 bg-gray-50 rounded-2xl p-2">

        {/* HEADER */}
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">
            Partner Details
          </h1>
          <p className="text-sm text-gray-500">
            Tell us about your experience and service details
          </p>
        </div>

        {/* BASIC DETAILS */}
        <section className="bg-white rounded-2xl shadow-sm p-6 space-y-4">
          <h2 className="font-semibold text-gray-800">
            Basic Information
          </h2>

          <Input
            type="number"
            placeholder="Years of Experience"
            value={form.yearsOfExperience}
            onChange={(e) =>
              setForm({ ...form, yearsOfExperience: e.target.value })
            }
          />

          <Input
            placeholder="Expertise (e.g. North Indian, Bartending)"
            value={form.expertise}
            onChange={(e) =>
              setForm({ ...form, expertise: e.target.value })
            }
          />

          <div>
            <p className="text-sm font-medium mb-2">
              Service Categories
            </p>
            <div className="flex flex-wrap gap-2">
              {SERVICE_CATEGORIES.map((cat) => {
                const active = form.serviceCategories.includes(cat);
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => toggleCategory(cat)}
                    className={`px-4 py-1.5 rounded-full border text-sm transition
                      ${active
                        ? "bg-black text-white border-black"
                        : "bg-gray-50 hover:bg-gray-100"
                      }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ADDRESS */}
        <section className="bg-white rounded-2xl shadow-sm p-6 space-y-4">
          <h2 className="font-semibold text-gray-800">
            Address Details
          </h2>

          <Input
            placeholder="Address Line"
            value={form.address.line1}
            onChange={(e) =>
              setForm({
                ...form,
                address: { ...form.address, line1: e.target.value },
              })
            }
          />

          <Input
            type="number"
            placeholder="Pin Code"
            value={form.address.pinCode}
            onChange={(e) =>
              setForm({
                ...form,
                address: { ...form.address, pinCode: e.target.value },
              })
            }
          />

          <select
            className="w-full border rounded-md p-2 text-sm"
            value={form.address.cityId}
            onChange={(e) =>
              setForm({
                ...form,
                address: { ...form.address, cityId: e.target.value },
              })
            }
          >
            <option value="">Select City</option>
            {cities.map((c: any) => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.state})
              </option>
            ))}
          </select>
        </section>

        {/* SKILLS */}
        <section className="bg-white rounded-2xl shadow-sm p-6 space-y-4">
          <h2 className="font-semibold text-gray-800">
            Skills
          </h2>

          <Input
            placeholder="Describe your skills"
            value={form.skillDetail}
            onChange={(e) =>
              setForm({ ...form, skillDetail: e.target.value })
            }
          />
        </section>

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
