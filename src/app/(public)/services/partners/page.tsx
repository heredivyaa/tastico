import { Suspense } from "react";
import PartnersClient from "./PartnersClient";

export const dynamic = "force-dynamic"; // 🔥 VERY IMPORTANT

export default function PartnersPage() {
  return (
    <Suspense fallback={<div className="p-6">Loading partners...</div>}>
      <PartnersClient />
    </Suspense>
  );
}
