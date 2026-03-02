"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Props = {
    formData: any;
    handleInputChange: (e: any) => void;
    cuisines: any[];
    serviceCategories: string[];
    toggleCategory: (cat: string) => void;
};

export default function Step2Professional({
    formData,
    handleInputChange,
    cuisines,
    serviceCategories,
    toggleCategory
}: Props) {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="yearsOfExperience">Years of Experience</Label>
                    <Input
                        id="yearsOfExperience"
                        name="yearsOfExperience"
                        type="number"
                        value={formData.yearsOfExperience}
                        onChange={handleInputChange}
                        placeholder="e.g. 5"
                        required
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="expertise">Specialization / Expertise</Label>
                    <select
                        name="expertise"
                        value={formData.expertise}
                        onChange={handleInputChange}
                        className="w-full p-2 bg-background border border-input rounded-md focus:ring-2 focus:ring-primary outline-none"
                    >
                        <option value="">Select Cuisine Expertise</option>
                        {cuisines.map((c: any) => (
                            <option key={c.id} value={c.name}>{c.name}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="space-y-3">
                <Label>What services do you offer?</Label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {serviceCategories.map((cat) => (
                        <button
                            key={cat}
                            type="button"
                            onClick={() => toggleCategory(cat)}
                            className={`p-3 rounded-xl border-2 text-sm font-medium transition-all ${formData.serviceCategories.includes(cat)
                                    ? "border-primary bg-primary/10 text-primary shadow-sm"
                                    : "border-border bg-background text-muted-foreground hover:border-primary/50"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            <div className="space-y-2">
                <Label htmlFor="skillDetail">Briefly describe your skills</Label>
                <textarea
                    id="skillDetail"
                    name="skillDetail"
                    value={formData.skillDetail}
                    onChange={handleInputChange}
                    className="w-full h-24 p-2 bg-background border border-input rounded-md focus:ring-2 focus:ring-primary outline-none resize-none"
                    placeholder="e.g. Expert in Indian Tandoor and Mughlai cuisine..."
                />
            </div>
        </div>
    );
}
