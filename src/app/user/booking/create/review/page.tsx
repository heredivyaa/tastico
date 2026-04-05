"use client";

import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store";
import { setBookingField } from "@/store/booking/booking.slice";
import { useCreateBooking } from "@/hooks/user/booking/useCreateBooking";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, useCallback } from "react";
import axios from "axios";
import { toast } from "react-toastify";

import ServiceSummary from "./components/ServiceSummary";
import EventSummary from "./components/EventSummary";
import MenuSummary from "./components/MenuSummary";
import ConfirmButton from "./components/ConfirmButton";
import BillBreakdown from "./components/BillBreakdown";

import useEvent from "@/hooks/services/event/useEvent";
import { calculateServicePrice } from "@/app/utils/servicePriceCalculator";
import { BillBreakdown as BillBreakdownType } from "@/types/billBreakdown";
import { getPartnerPercentage } from "@/app/utils/payout/getPartnerPercentage";

export default function ReviewPage() {
  const booking = useSelector((state: RootState) => state.booking);
  // Get user from Redux store directly
  const user = useSelector((state: RootState) => state.auth.user);

  const dispatch = useDispatch();
  const router = useRouter();
  const { mutate, isPending } = useCreateBooking();
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  const [menuPrices, setMenuPrices] = useState<Record<string, number>>({});

  // Coupon State
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{
    id: string;
    code: string;
    discount: number;
  } | null>(null);
  const [isCheckingCoupon, setIsCheckingCoupon] = useState(false);

  const [paymentType, setPaymentType] = useState<"FULL" | "ADVANCE">("ADVANCE");

  const guestCount = booking.guestCount ?? 1;
  const platformFee = 49;

  /* ---------------- SERVICE TYPE ---------------- */
  const isChefOrCook =
    booking.serviceCategory.includes("CHEF") ||
    booking.serviceCategory.includes("COOK");

  const isBartender = booking.serviceCategory.includes("BARTENDER");

  const isSinger =
    booking.serviceCategory.includes("SINGER");

  /* ---------------- EVENT ---------------- */
  const { data: event } = useEvent(booking.eventTypeId ?? undefined);
  const eventPrice = 0;

  /* ---------------- SERVICE BREAKDOWN ---------------- */
  const serviceBreakdown = useMemo<Record<string, number>>(() => {
    const breakdown: Record<string, number> = {};

    booking.serviceCategory.forEach((category) => {
      breakdown[category] = calculateServicePrice(
        category,
        guestCount
      );
    });

    return breakdown;
  }, [booking.serviceCategory, guestCount]);

  const servicePrice = useMemo(
    () =>
      Object.values(serviceBreakdown).reduce(
        (sum, price) => sum + price,
        0
      ),
    [serviceBreakdown]
  );

  /* ---------------- GUEST CHARGES ---------------- */
  const guestCharges = isChefOrCook
    ? (guestCount === 1 ? 100 : guestCount * 89)
    : 0;

  /* ---------------- MENU ---------------- */
  const handleMenuPriceLoad = useCallback(
    (id: string, price: number) => {
      setMenuPrices((prev) =>
        prev[id] === price ? prev : { ...prev, [id]: price }
      );
    },
    []
  );

  const menuTotal = useMemo(
    () =>
      Object.values(menuPrices).reduce(
        (sum, price) => sum + price,
        0
      ),
    [menuPrices]
  );

  /* ---------------- TOTAL ---------------- */
  const totalAmount =
    servicePrice +
    guestCharges +
    menuTotal +
    platformFee +
    eventPrice;

  const partnerPercent = getPartnerPercentage(totalAmount);
  const advancePercent = 100 - partnerPercent;
  const finalAmount = Math.max(0, totalAmount - (appliedCoupon?.discount || 0));
  const advanceAmount = Math.ceil((finalAmount * advancePercent) / 100);

  /* ---------------- COUPON HANDLER ---------------- */
  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return;

    setIsCheckingCoupon(true);
    try {
      const res = await axios.post("/api/users/booking/coupon/validate", {
        code: couponCode,
        totalAmount,
        userId: user?.id,
      });

      if (res.data.success) {
        setAppliedCoupon({
          id: res.data.data.couponId,
          code: res.data.data.code,
          discount: res.data.data.discount,
        });
        toast.success("Coupon applied successfully!");
      }
    } catch (error: any) {
      console.error(error);
      toast.error(error.response?.data?.message || "Failed to apply coupon");
      setAppliedCoupon(null);
    } finally {
      setIsCheckingCoupon(false);
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponCode("");
  };


  /* ---------------- BILL BREAKDOWN ---------------- */
  const billBreakdown: BillBreakdownType = useMemo(
    () => ({
      services: serviceBreakdown,

      guestCharges: {
        guestCount: isChefOrCook ? guestCount : 0,
        rate: isChefOrCook ? (guestCount === 1 ? 100 : 89) : 0,
        amount: guestCharges,
      },

      menuTotal,

      ingredientTotal: 0,
      ingredientsOrdered: false,
      ingredientsPaid: false,

      eventCharges: eventPrice,
      platformFee,
      totalAmount: Math.max(0, totalAmount - (appliedCoupon?.discount || 0)), // Store final amount
    }),
    [
      serviceBreakdown,
      guestCount,
      guestCharges,
      menuTotal,
      eventPrice,
      platformFee,
      totalAmount,
      isSinger,
      appliedCoupon
    ]
  );

  /* ---------------- GUARDS ---------------- */
  useEffect(() => {
    if (
      !booking.cityId ||
      !booking.bookingDate ||
      !booking.startTime ||
      !booking.endTime ||
      booking.guestCount < 1
    ) {
      router.replace("/user/booking/create/details");
    }

    if (isChefOrCook && booking.menuItems.length === 0) {
      router.replace("/user/booking/create/menu");
    }
  }, [booking, isChefOrCook, router]);

  /* ---------------- SUCCESS SUBMISSION STATE ---------------- */
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [successBookingId, setSuccessBookingId] = useState<string | null>(null);

  /* ---------------- SUBMIT ---------------- */
  const submit = () => {
    dispatch(
      setBookingField({
        key: "billBreakdown",
        value: billBreakdown,
      })
    );

    mutate(
      {
        ...booking,
        totalAmount: totalAmount, // Send subtotal, backend re-calculates discount OR we send couponId
        couponId: appliedCoupon?.id,
        billBreakdown,
      },
      {
        onSuccess: (data: any) => {
          if (data.requiresApproval) {
            setSuccessBookingId(data.bookingId);
            setShowSuccessMessage(true);
          } else {
            router.push(
              `/user/booking/create/payment?bookingId=${data.bookingId}&paymentType=${paymentType}`
            );
          }
        },
      }
    );
  };

  /* ---------------- ADD TO CART (no payment redirect) ---------------- */
  const addToCart = () => {
    dispatch(
      setBookingField({
        key: "billBreakdown",
        value: billBreakdown,
      })
    );

    setIsAddingToCart(true);
    mutate(
      {
        ...booking,
        totalAmount: totalAmount,
        couponId: appliedCoupon?.id,
        billBreakdown,
      },
      {
        onSuccess: () => {
          toast.success("Booking saved! Complete payment anytime from My Bookings.");
          router.push("/user/dashboard/booking/my");
        },
        onError: () => {
          setIsAddingToCart(false);
        },
      }
    );
  };

  /* ---------------- SUCCESS UI ---------------- */
  if (showSuccessMessage) {
    return (
      <div className="max-w-xl card mx-auto py-10 px-6 space-y-6  shadow-lg rounded-2xl mt-10 text-center">
        <div className="flex justify-center">
          <div className="bg-green-100 p-4 rounded-full">
            <svg
              className="w-12 h-12 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        </div>

        <h2 className="text-2xl font-bold ">Booking Submitted!</h2>

        <div className="card p-5 text-left space-y-3">
          <p className="font-medium text-lg text-green-600">
            For any help, please contact: <br />
            <span className="text-2xl font-bold">+91 6209628084</span>
          </p>
          <p >
            We will check if a singer is available in your area and inform you shortly.
          </p>
          <p >
            Once confirmed by the admin, you will be able to proceed with the payment.
          </p>
          <p className="text-sm mt-2">
            Reference ID: #{successBookingId?.slice(-5).toUpperCase()}
          </p>
        </div>

        <p className="text-lg font-medium ">
          Thank you for choosing Tastico for your party!
        </p>

        <button
          onClick={() => router.push("/user/dashboard")}
          className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition"
        >
          Go to Dashboard
        </button>
      </div>
    );
  }

  /* ---------------- UI ---------------- */
  return (
    <div className="max-w-4xl card mx-auto py-2 px-3 space-y-4 mt-2">
      {/* TITLE */}
      <h1 className="text-3xl font-bold text-foreground">
        Review Booking
      </h1>

      {/* SECTIONS */}
      <div className="space-y-4">
        <ServiceSummary booking={booking} />
        <EventSummary event={event} />

        {/* Menu only for Chef / Cook */}
        {isChefOrCook && (
          <MenuSummary
            menuItems={booking.menuItems}
            menuTotal={menuTotal}
            onPriceLoad={handleMenuPriceLoad}
          />
        )}

        {/* COUPON SECTION */}
        <div className="card p-5">
          <h3 className="card-title text-lg mb-3">Offers & Coupons</h3>

          {appliedCoupon ? (
            <div className="flex justify-between items-center bg-primary/5 border border-primary/20 p-3 rounded-lg">
              <div className="flex items-center gap-2">
                <span className="text-primary font-bold text-lg">
                  %
                </span>
                <div>
                  <p className="text-foreground font-medium">Coupon Applied</p>
                  <p className="text-muted-foreground text-sm">{appliedCoupon.code} • ₹{appliedCoupon.discount} saved</p>
                </div>
              </div>
              <button
                onClick={removeCoupon}
                className="text-[var(--error-500)] hover:opacity-80 font-medium text-sm transition-opacity"
              >
                Remove
              </button>
            </div>
          ) : (
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Enter Coupon Code"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                className="flex-1 bg-background text-foreground border border-input p-2 rounded-lg outline-none focus:ring-2 focus:ring-primary/50 placeholder:text-muted-foreground transition-all"
              />
              <button
                onClick={handleApplyCoupon}
                disabled={!couponCode || isCheckingCoupon}
                className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium disabled:opacity-50 hover:bg-primary/90 transition-colors"
              >
                {isCheckingCoupon ? "Applying..." : "Apply"}
              </button>
            </div>
          )}
        </div>

        {/* PAYMENT OPTION SELECTOR */}
        {(isChefOrCook || isBartender) && (
          <div className="card p-5 space-y-3">
            <h3 className="card-title text-lg font-bold">Payment Option</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                onClick={() => setPaymentType("ADVANCE")}
                className={`p-4 border-2 rounded-xl text-left cursor-pointer transition-all ${
                  paymentType === "ADVANCE"
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/50"
                }`}
              >
                <p className="font-bold text-foreground">Advance Payment ({advancePercent}%)</p>
                <p className="text-sm text-muted-foreground mt-1">Pay ₹{advanceAmount} advance to confirm booking</p>
              </button>
              
              <button
                onClick={() => setPaymentType("FULL")}
                className={`p-4 border-2 rounded-xl text-left cursor-pointer transition-all ${
                  paymentType === "FULL"
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/50"
                }`}
              >
                <p className="font-bold text-foreground">Full Payment</p>
                <p className="text-sm text-muted-foreground mt-1">Pay full amount now</p>
              </button>
            </div>
          </div>
        )}

        <BillBreakdown
          serviceBreakdown={serviceBreakdown}
          guestCharges={guestCharges}
          menuTotal={menuTotal}
          platformFee={platformFee}
          eventPrice={eventPrice}
          totalAmount={totalAmount}
          discount={appliedCoupon?.discount}
          couponCode={appliedCoupon?.code}
        />
      </div>

      {/* CTA */}
      <div className="space-y-3">
        {/* ADD TO CART */}
        <button
          onClick={addToCart}
          disabled={isPending || isAddingToCart || (isChefOrCook && booking.menuItems.length === 0)}
          className={`w-full py-4 rounded-lg text-lg font-semibold border-2 transition ${
            isAddingToCart
              ? "bg-gray-100 border-gray-300 text-gray-400 cursor-not-allowed"
              : "bg-background border-primary text-primary hover:bg-primary/5"
          }`}
        >
          {isAddingToCart ? "Saving Booking..." : "🛒 Booking Add to Cart"}
        </button>

        {/* CONFIRM & PAY */}
        <ConfirmButton
          isPending={isPending && !isAddingToCart}
          disabled={isChefOrCook && booking.menuItems.length === 0}
          onClick={submit}
        />
      </div>
    </div>
  );
}
