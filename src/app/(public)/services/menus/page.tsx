import { Suspense } from "react";
import MenusClient from "./MenusClient";

export const dynamic = "force-dynamic"; // 🔥 REQUIRED

export default function MenusPage() {
  return (
    <Suspense fallback={<div className="p-6">Loading menus...</div>}>
      <MenusClient />
    </Suspense>
  );
}
