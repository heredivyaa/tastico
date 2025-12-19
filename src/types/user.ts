export interface Address {
  id: string;
  line1: string;
  line2?: string;
  pinCode: number;
  cityId: string;
}

export interface CustomerProfile {
  id: string;
  userId: string;
  addressId: string | null;
  address: Address | null;
}

export interface UserImage {
  url: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: "CUSTOMER" | "PARTNER" | "ADMIN";
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  userImage: UserImage | null;
  customerProfile: CustomerProfile | null;
}
