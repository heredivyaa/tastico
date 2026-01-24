'use client';
import GoToBackButton from "@/components/shared/GoToBackButton";
import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-white px-6">
      <h1 className="text-6xl font-extrabold text-orange-600">404</h1>

      <p className="mt-4 text-gray-600 text-lg text-center max-w-md">
        The page you are looking for doesn't exist.
      </p>
      <GoToBackButton/>

      <Link
        href="/"
        className="mt-6 px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition"
      >
        Go Home
      </Link>
    </main>
  );
}
