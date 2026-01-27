"use client";

import { useParams } from "next/navigation";
import { usePartnerBookingDetails } from "@/hooks/partner/usePartnerBookings";
import BookingInfo from "./components/BookingInfo";
import PartnerAccept from "./components/PartnerAccept";
import ReachLocationOtp from "./components/ReachLocationOtp";
import CompleteWorkOtp from "./components/CompleteWorkOtp";
import { Spinner } from "@/components/ui/spinner";
import GoToBackButton from "@/components/shared/GoToBackButton";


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
    <div className="p-2 flex flex-col items-center justify-center">
      
    <div className="space-y-2  rounded-2xl p-2 flex flex-col items-center justify-center border border-border bg-card ">
      <GoToBackButton/>
      <BookingInfo booking={data} />
      <PartnerAccept booking={data} />
      <ReachLocationOtp booking={data} />
      <CompleteWorkOtp booking={data} />
    </div>
    </div>
  );
}
