"use client";

import { useParams } from "next/navigation";
import { usePartnerBookingDetails } from "@/hooks/partner/usePartnerBookings";
import BookingInfo from "./components/BookingInfo";
import PartnerAccept from "./components/PartnerAccept";
import ReachLocationOtp from "./components/ReachLocationOtp";
import CompleteWorkOtp from "./components/CompleteWorkOtp";
import { Spinner } from "@/components/ui/spinner";


export default function BookingDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading } = usePartnerBookingDetails(id);

  if (isLoading){
    return (
      <div className="flex w-full h-96 items-center justify-center">
        <Spinner size={50}/>
      </div>
    )
  }
  if (!data) return <p>Booking not found</p>;

  return (
    <div className="space-y-6  flex flex-col items-center justify-center">
      <BookingInfo booking={data} />
      <PartnerAccept booking={data} />
      <ReachLocationOtp booking={data} />
      <CompleteWorkOtp booking={data} />
    </div>
  );
}
