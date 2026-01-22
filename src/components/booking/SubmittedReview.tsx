"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Star } from "lucide-react";

export default function SubmittedReview({
  rating,
  reviewText,
}: {
  rating: number;
  reviewText?: string | null;
}) {
  return (
    <Card className="rounded-xl shadow bg-white">
      <CardHeader className="font-semibold text-lg">
        Your Feedback
      </CardHeader>

      <CardContent className="space-y-1">
        {/* STARS */}
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              size={22}
              className={
                star <= rating
                  ? "fill-yellow-400 text-yellow-400"
                  : "text-gray-300"
              }
            />
          ))}
        </div>

        {/* REVIEW TEXT */}
        {reviewText ? (
          <p className="text-gray-700 text-sm">{reviewText}</p>
        ) : (
          <p className="text-gray-400 text-sm italic">
            No written review provided
          </p>
        )}
      </CardContent>
    </Card>
  );
}
