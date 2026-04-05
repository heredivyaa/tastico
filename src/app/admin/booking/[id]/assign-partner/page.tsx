"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useMemo } from "react";
import Link from "next/link";
import { toast } from "react-toastify";

import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";

import {
  useAdminBookingDetails,
  useAssignPartner,
} from "@/hooks/admin/booking";
import { usePartners } from "@/hooks/services/partner/usePartners";
import GoToBackButton from "@/components/shared/GoToBackButton";
import { ServiceCategory } from "@prisma/client";
import AssignedPartners from "../components/AssignedPartners";

/* ================= TYPES ================= */
type Partner = {
  id: string;
  serviceCategories: ServiceCategory[];
  user: {
    name: string;
  };
  ratingSummary?: {
    average: string | null;
    count: number;
  };
};

export default function AssignPartnerPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const [selectedService, setSelectedService] =
    useState<ServiceCategory | null>(null);

  const [selectedPartner, setSelectedPartner] =
    useState<Partner | null>(null);

  /* ================= BOOKING ================= */
  const {
    data: booking,
    isLoading: bookingLoading,
  } = useAdminBookingDetails(id);

  /* ================= PARTNERS ================= */
  const {
    data: partners = [],
    isLoading: partnersLoading,
  } = usePartners("");

  const assignPartner = useAssignPartner();

  /* ================= AVAILABLE SERVICES ================= */
  const availableServices = useMemo<ServiceCategory[]>(() => {
    if (!booking?.billBreakdown) return [];

    return (Object.entries({
      COOK: booking.billBreakdown.cookCharge,
      CHEF: booking.billBreakdown.chefCharge,
      WAITER: booking.billBreakdown.waiterCharge,
      BARTENDER: booking.billBreakdown.bartenderCharge,
      CLEANER: booking.billBreakdown.cleanerCharge,
    }) as [ServiceCategory, number][])
      .filter(([_, price]) => price > 0)
      .map(([service]) => service);
  }, [booking]);

  /* ================= FILTER PARTNERS ================= */
  const eligiblePartners = useMemo(() => {
    if (!selectedService) return [];
    return partners.filter((p: Partner) =>
      p.serviceCategories.includes(selectedService)
    );
  }, [partners, selectedService]);

  /* ================= LOADING ================= */
  if (bookingLoading || partnersLoading) {
    return (
      <div className="flex justify-center items-center h-40">
        <Spinner size={40} />
      </div>
    );
  }

  if (!booking) {
    return (
      <p className="text-center text-muted-foreground">
        Booking not found
      </p>
    );
  }

  /* ================= PAYMENT GUARD ================= */
  const hasAnyPayment = booking.payment?.some(
    (p: any) => p.status === "COMPLETED"
  );

  if (!hasAnyPayment) {
    return (
      <div className="max-w-3xl mx-auto space-y-4">
        <GoToBackButton />
        <div className="card p-8 text-center space-y-3">
          <p className="text-4xl">💳</p>
          <h2 className="text-xl font-bold text-foreground">
            Payment Not Received Yet
          </h2>
          <p className="text-muted-foreground text-sm">
            Partner can only be assigned after the customer has made at
            least an advance payment for this booking.
          </p>
          <p className="text-xs text-orange-500 font-medium">
            Booking #{booking.id.slice(-5).toUpperCase()} — Status:{" "}
            {booking.status}
          </p>
          <Button variant="outline" onClick={() => router.push(`/admin/booking/${booking.id}`)}>
            Back to Booking
          </Button>
        </div>
      </div>
    );
  }

  /* ================= ASSIGN HANDLER ================= */
  const handleAssign = () => {
    if (!selectedPartner || !selectedService) return;

    assignPartner.mutate(
      {
        bookingId: booking.id,
        partnerId: selectedPartner.id,
        serviceCategory: selectedService,
      },
      {
        onSuccess: () => {
          toast.success(
            `${selectedService} partner assigned successfully`
          );
          // ✅ RESET STATE AFTER SUCCESS
          setSelectedPartner(null);
          setSelectedService(null);
        },
      }
    );
  };

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <GoToBackButton />

      {/* ================= HEADER ================= */}
      <div className="card p-6">
        <h1 className="text-2xl font-bold">Assign Partner</h1>
        <p className="text-md text-muted-foreground">
          Booking ID: {booking.id.slice(-5).toUpperCase()}
        </p>
      </div>

      {/* ASSIGNED PARTNERS */}
            <AssignedPartners booking={booking} />

      {/* ================= SERVICE SELECT ================= */}
      <div className="card p-6 space-y-3">
        <h2 className="text-lg font-semibold">Select Service</h2>

        <div className="flex flex-wrap gap-2">
          {availableServices.map((service) => (
            <Button
              key={service}
              size="sm"
              variant={
                selectedService === service ? "default" : "outline"
              }
              onClick={() => {
                setSelectedService(service);
                setSelectedPartner(null);
              }}
            >
              {service}
            </Button>
          ))}
        </div>
      </div>

      {/* ================= PARTNERS ================= */}
      {selectedService && (
        <div className="card p-6 space-y-3">
          <h2 className="text-lg font-semibold">
            Available {selectedService} Partners
          </h2>

          {eligiblePartners.length === 0 ? (
            <p className="text-error-500">
              No partners available for this service
            </p>
          ) : ( 
            eligiblePartners.map((p:any) => {
              const isSelected = selectedPartner?.id === p.id;

              return (
                <div
                  key={p.id}
                  className="flex justify-between items-center border rounded-lg p-3"
                >
                  <div>
                    <p className="font-medium">{p.user.name}</p>
                    {p.ratingSummary?.average && (
                      <p className="text-xs text-muted-foreground">
                        ⭐ {p.ratingSummary.average} (
                        {p.ratingSummary.count})
                      </p>
                    )}
                  </div>

                  {isSelected ? (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setSelectedPartner(null)}
                    >
                      Remove
                    </Button>
                  ) : (
                    <div className="flex gap-3">
                      <Link
                        href={`/admin/partner/details/${p.id}`}
                        className="text-sm text-primary underline"
                      >
                        Details
                      </Link>
                      <Button
                        size="sm"
                        onClick={() => setSelectedPartner(p)}
                      >
                        Select
                      </Button>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}

      {/* ================= CONFIRM ================= */}
      {selectedPartner && selectedService && (
        <div className="card p-6 space-y-4">
          <h2 className="text-lg font-semibold">
            Confirm Assignment
          </h2>

          <p>
            Assign <b>{selectedPartner.user.name}</b> as{" "}
            <b>{selectedService}</b>
          </p>

          <div className="flex gap-3">
            <Button
              onClick={handleAssign}
              disabled={assignPartner.isPending}
            >
              {assignPartner.isPending
                ? "Assigning..."
                : "Assign Partner"}
            </Button>

            <Button
              variant="outline"
              onClick={() =>
                router.push(`/admin/booking/${booking.id}`)
              }
            >
              Cancel
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
