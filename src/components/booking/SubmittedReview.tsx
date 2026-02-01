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
    <Card className="border border-border rounded-xl shadow-sm">
      <CardHeader className="font-semibold text-lg text-foreground">
        Your Feedback
      </CardHeader>

      <CardContent className="space-y-3">
        {/* STARS */}
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((star) => {
            const active = star <= rating;

            return (
              <Star
                key={star}
                size={22}
                className={`
                  ${
                    active
                      ? "fill-accent text-orange-500"
                      : "text-muted-foreground"
                  }
                `}
              />
            );
          })}
        </div>

        {/* REVIEW TEXT */}
        {reviewText ? (
          <p className="text-sm text-foreground leading-relaxed">
            {reviewText}
          </p>
        ) : (
          <p className="text-sm italic text-muted-foreground">
            No written review provided
          </p>
        )}
      </CardContent>
    </Card>
  );
}
