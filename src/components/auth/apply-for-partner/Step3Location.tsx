"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Props = {
    formData: any;
    handleInputChange: (e: any) => void;
    cities: any[];
};

export default function Step3Location({ formData, handleInputChange, cities }: Props) {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="space-y-2">
                <Label htmlFor="line1">Flat / House No. / Building / Street</Label>
                <Input
                    id="line1"
                    name="line1"
                    value={formData.line1}
                    onChange={handleInputChange}
                    placeholder="123, Green Park Ave"
                    required
                />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="pinCode">Pincode</Label>
                    <Input
                        id="pinCode"
                        name="pinCode"
                        value={formData.pinCode}
                        onChange={handleInputChange}
                        placeholder="110001"
                        maxLength={6}
                        required
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="cityId">City</Label>
                    <select
                        id="cityId"
                        name="cityId"
                        value={formData.cityId}
                        onChange={handleInputChange}
                        className="w-full p-2 bg-background border border-input rounded-md focus:ring-2 focus:ring-primary outline-none"
                        required
                    >
                        <option value="">Select City</option>
                        {cities.map((city: any) => (
                            <option key={city.id} value={city.id}>{city.name} - {city.state}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="state">State</Label>
                    <Input
                        id="state"
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        placeholder="e.g. Maharashtra"
                        readOnly
                        className="bg-muted"
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="country">Country</Label>
                    <Input
                        id="country"
                        name="country"
                        value={formData.country}
                        readOnly
                        className="bg-muted"
                    />
                </div>
            </div>
        </div>
    );
}
