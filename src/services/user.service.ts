import api from "@/lib/api";

export const userService = {
  // ===============================
  // PROFILE
  // ===============================
  async getProfile() {
    const res = await api.get("/users/profile/get");
    return res.data;
  },

  async updateProfile(data: FormData) {
    const res = await api.put("/users/profile/update", data);
    return res.data;
  },

  // ===============================
  // STEP-0: CHECK APPLY STATUS
  // ===============================
  async getApplyPartnerStatus() {
    const res = await api.get("/users/apply-for-partner/status");
    return res.data;
  },

  // ===============================
  // STEP-1: CREATE APPLICATION
  // ===============================
  async applyForPartner() {
    const res = await api.post("/users/apply-for-partner/registration");
    return res.data;
  },
  
  // ===============================
    // STEP-2: BASIC DETAILS ✅
    // ===============================
    async saveBasicDetails(
      profileId: string,
      data: {
        yearsOfExperience: number;
        expertise: string;
        serviceCategories: string[];
        preferredLocations?: string[];
      }
    ) {
      const res = await api.put(
        `/users/apply-for-partner/details/${profileId}`,
        data
      );
      return res.data;
    },

  // ===============================
  // STEP-4: KYC UPLOAD
  // ===============================
  async uploadKyc(formData: FormData) {
    const res = await api.post("/users/profile/kyc/upload", formData);
    return res.data;
  },


  // ===============================
  // KYC STATUS
  // ===============================
  async getKycStatus() {
    const res = await api.get("/users/profile/kyc/status");
    return res.data;
  },

  // ===============================
  // STEP-5: PREVIEW
  // ===============================
  async getPartnerPreview() {
    const res = await api.get("/users/apply-for-partner/preview");
    return res.data;
  },

  // ===============================
  // STEP-7: SUCCESS
  // ===============================
  async getApplySuccess() {
    const res = await api.get("/users/apply-for-partner/success");
    return res.data;
  },
};
