import { BookingStatus } from "@/generated/prisma/enums";

export const formatDate = (date: string | Date) =>
  new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

export const formatTime = (date: string | Date) =>
  new Date(date).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

export const BookingStatusColor = (status: BookingStatus) => {
  switch (status) {
    case BookingStatus.PAYMENT_PENDING:
      return "bg-orange-100 text-orange-800";
    case BookingStatus.PAYMENT_FAILED:
      return "bg-red-100 text-red-800";
    case BookingStatus.PENDING_ASSIGNMENT:
      return "bg-yellow-100 text-yellow-800";
    case BookingStatus.ASSIGNED:
      return "bg-indigo-100 text-indigo-800";
    case BookingStatus.CONFIRMED:
      return "bg-blue-100 text-blue-800";
    case BookingStatus.REACHED:
      return "bg-purple-100 text-purple-800";
    case BookingStatus.IN_PROGRESS:
      return "bg-violet-100 text-violet-800";
    case BookingStatus.COMPLETED:
      return "bg-green-100 text-green-800";
    case BookingStatus.CANCELLED:
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-700";
  }
};
