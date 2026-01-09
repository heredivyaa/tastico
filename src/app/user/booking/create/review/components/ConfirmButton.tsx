export default function ConfirmButton({
  isPending,
  disabled,
  onClick,
}: any) {
  return (
    <button
      onClick={onClick}
      disabled={isPending || disabled}
      className={`w-full py-4 rounded-lg text-lg font-semibold transition ${
        isPending
          ? "bg-gray-400 cursor-not-allowed"
          : "bg-black text-white hover:bg-gray-900"
      }`}
    >
      {isPending ? "Creating Booking..." : "Confirm & Pay"}
    </button>
  );
}
