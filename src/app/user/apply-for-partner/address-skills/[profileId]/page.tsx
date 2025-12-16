"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import api from "@/lib/api";
import { useRouter, useParams } from "next/navigation";
import { cityService } from "@/services/city.service";

type City = {
  id: string;
  name: string;
  state: string;
};

export default function AddressSkillsPage() {
  const router = useRouter();
  const params = useParams();
  const profileId = params.profileId as string;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [cities, setCities] = useState<City[]>([]);

  // ===============================
  // LOAD CITIES ONLY
  // ===============================
  useEffect(() => {
    async function loadCities() {
      try {
        const cityRes = await cityService.list();
        setCities(cityRes.data.cities || cityRes);
      } catch {
        alert("Unable to load cities");
      } finally {
        setLoading(false);
      }
    }

    loadCities();
  }, []);

  const [addresses, setAddresses] = useState([
    {
      type: "CURRENT",
      line1: "",
      line2: "",
      pinCode: 0,
      cityId: "",
    },
  ]);

  const [skills, setSkills] = useState([
    {
      category: "CHEF",
      detail: "",
    },
  ]);

  // ===============================
  // SUBMIT
  // ===============================
  const submit = async () => {
    if (!profileId) {
      alert("Profile ID missing");
      return;
    }

    const addr = addresses[0];

    if (!addr.line1 || !addr.pinCode || !addr.cityId) {
      alert("Please fill complete address details");
      return;
    }

    if (!skills[0].detail.trim()) {
      alert("Please enter skill details");
      return;
    }

    setSaving(true);

    try {
      await api.put(
        `/users/apply-for-partner/address-skills/${profileId}`,
        { addresses, skills }
      );

      router.push(`/user/apply-for-partner/kyc/${profileId}`);
    } catch {
      alert("Failed to save address & skills");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="p-6 text-center">Loading...</div>;
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h2 className="text-lg font-semibold mb-4">
        Address & Skills
      </h2>

      {/* ADDRESS */}
      <div className="mb-6">
        <h3 className="font-medium mb-2">Address</h3>

        <input
          placeholder="Address Line"
          className="border p-2 w-full mb-2"
          value={addresses[0].line1}
          onChange={(e) => {
            const copy = [...addresses];
            copy[0].line1 = e.target.value;
            setAddresses(copy);
          }}
        />

        <input
          placeholder="Pin Code"
          type="number"
          className="border p-2 w-full mb-2"
          value={addresses[0].pinCode || ""}
          onChange={(e) => {
            const copy = [...addresses];
            copy[0].pinCode = Number(e.target.value);
            setAddresses(copy);
          }}
        />

        {/* CITY DROPDOWN */}
        <select
          className="border p-2 w-full mb-2"
          value={addresses[0].cityId}
          onChange={(e) => {
            const copy = [...addresses];
            copy[0].cityId = e.target.value;
            setAddresses(copy);
          }}
        >
          <option value="">Select City</option>
          {cities.map((city) => (
            <option key={city.id} value={city.id}>
              {city.name} ({city.state})
            </option>
          ))}
        </select>
      </div>

      {/* SKILLS */}
      <div className="mb-6">
        <h3 className="font-medium mb-2">Skills</h3>

        <input
          placeholder="Skill detail"
          className="border p-2 w-full mb-2"
          value={skills[0].detail}
          onChange={(e) => {
            const copy = [...skills];
            copy[0].detail = e.target.value;
            setSkills(copy);
          }}
        />
      </div>

      <Button
        onClick={submit}
        disabled={saving}
        className="w-full"
      >
        {saving ? "Saving..." : "Save & Continue"}
      </Button>
    </div>
  );
}
