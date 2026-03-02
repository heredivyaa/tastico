"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload } from "lucide-react";

type Props = {
    formData: any;
    handleInputChange: (e: any) => void;
    handleFileChange: (e: React.ChangeEvent<HTMLInputElement>, key: string) => void;
    previews: any;
};

export default function Step4Kyc({
    formData,
    handleInputChange,
    handleFileChange,
    previews
}: Props) {
    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">

            {/* Profile Picture */}
            <div className="space-y-2">
                <Label>Profile Picture</Label>
                <div className="flex items-center gap-4">
                    <label className="flex-1 cursor-pointer group">
                        <div className="border-2 border-dashed border-border rounded-xl p-4 text-center group-hover:border-primary transition-colors">
                            <Upload className="mx-auto h-8 w-8 text-muted-foreground group-hover:text-primary" />
                            <span className="mt-2 block text-xs font-medium">Click to upload Photo</span>
                            <Input
                                type="file"
                                className="hidden"
                                accept="image/*"
                                onChange={(e) => handleFileChange(e, "profilePicture")}
                            />
                        </div>
                    </label>
                    {previews.profilePicture && (
                        <img src={previews.profilePicture} className="h-20 w-20 object-cover rounded-full border shadow-sm" />
                    )}
                </div>
            </div>

            {/* Identity Docs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label>Aadhaar Front</Label>
                    <div className="flex items-center gap-4">
                        <label className="flex-1 cursor-pointer group">
                            <div className="border-2 border-dashed border-border rounded-xl p-4 text-center group-hover:border-primary transition-colors">
                                <Upload className="mx-auto h-8 w-8 text-muted-foreground group-hover:text-primary" />
                                <span className="mt-2 block text-xs font-medium">Click to upload</span>
                                <Input
                                    type="file"
                                    className="hidden"
                                    accept="image/*"
                                    onChange={(e) => handleFileChange(e, "aadhaarFront")}
                                />
                            </div>
                        </label>
                        {previews.aadhaarFront && (
                            <img src={previews.aadhaarFront} className="h-20 w-32 object-cover rounded-lg border" />
                        )}
                    </div>
                </div>
                <div className="space-y-2">
                    <Label>Aadhaar Back</Label>
                    <div className="flex items-center gap-4">
                        <label className="flex-1 cursor-pointer group">
                            <div className="border-2 border-dashed border-border rounded-xl p-4 text-center group-hover:border-primary transition-colors">
                                <Upload className="mx-auto h-8 w-8 text-muted-foreground group-hover:text-primary" />
                                <span className="mt-2 block text-xs font-medium">Click to upload</span>
                                <Input
                                    type="file"
                                    className="hidden"
                                    accept="image/*"
                                    onChange={(e) => handleFileChange(e, "aadhaarBack")}
                                />
                            </div>
                        </label>
                        {previews.aadhaarBack && (
                            <img src={previews.aadhaarBack} className="h-20 w-32 object-cover rounded-lg border" />
                        )}
                    </div>
                </div>
            </div>

            {/* ID PROOF */}
            <div className="space-y-2">
                <Label>ID Proof / Professional Certificate (Identity Verification)</Label>
                <div className="flex items-center gap-4">
                    <label className="flex-1 cursor-pointer group">
                        <div className="border-2 border-dashed border-border rounded-xl p-4 text-center group-hover:border-primary transition-colors">
                            <Upload className="mx-auto h-8 w-8 text-muted-foreground group-hover:text-primary" />
                            <span className="mt-2 block text-xs font-medium">Upload Certificate / Other ID Proof</span>
                            <Input
                                type="file"
                                className="hidden"
                                accept="image/*"
                                onChange={(e) => handleFileChange(e, "idProof")}
                            />
                        </div>
                    </label>
                    {previews.idProof && (
                        <img src={previews.idProof} className="h-20 w-32 object-cover rounded-lg border shadow-sm" />
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="aadhaarNumber">Aadhaar Number</Label>
                    <Input
                        id="aadhaarNumber"
                        name="aadhaarNumber"
                        value={formData.aadhaarNumber}
                        onChange={handleInputChange}
                        placeholder="1234 5678 9012"
                        maxLength={12}
                        required
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="panNumber">PAN Number</Label>
                    <Input
                        id="panNumber"
                        name="panNumber"
                        value={formData.panNumber}
                        onChange={handleInputChange}
                        placeholder="ABCDE1234F"
                        maxLength={10}
                        required
                    />
                </div>
            </div>

            {/* Bank Details */}
            <div className="pt-6 border-t">
                <h3 className="text-lg font-bold mb-4">Banking Information</h3>
                <div className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="bankAccountNumber">Bank Account Number</Label>
                        <Input
                            id="bankAccountNumber"
                            name="bankAccountNumber"
                            value={formData.bankAccountNumber}
                            onChange={handleInputChange}
                            placeholder="000000000000"
                            required
                        />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="ifscCode">IFSC Code</Label>
                            <Input
                                id="ifscCode"
                                name="ifscCode"
                                value={formData.ifscCode}
                                onChange={handleInputChange}
                                placeholder="SBIN0001234"
                                className="uppercase"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="upiId">UPI ID</Label>
                            <Input
                                id="upiId"
                                name="upiId"
                                value={formData.upiId}
                                onChange={handleInputChange}
                                placeholder="username@bank"
                                required
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
