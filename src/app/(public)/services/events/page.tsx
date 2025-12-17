import { Suspense } from "react";
import EventsClient from "./EventsClient";

export const dynamic = "force-dynamic"; // 🔥 REQUIRED

export default function EventsPage() {
  return (
    <Suspense fallback={<div className="p-6">Loading events...</div>}>
      <EventsClient />
    </Suspense>
  );
}
