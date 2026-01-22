"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Star } from "lucide-react";
import api from "@/lib/api";
import { toast } from "react-toastify";

export default function ReviewRating({
  bookingId,
  partnerId,
  onSuccess,
}: {
  bookingId: string;
  partnerId: string;
  onSuccess?: () => void;
}) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [loading, setLoading] = useState(false);

  const submitReview = async () => {
    if (!rating) {
      toast.error("Please select a rating");
      return;
    }

    try {
      setLoading(true);

      await api.post("/users/booking/review-rating", {
        bookingId,
        rating,
        reviewText,
        partnerId,
      });

      toast.success("Thank you for your feedback ⭐");
      onSuccess?.();
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message || "Failed to submit review"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="rounded-xl shadow">
      <CardHeader className="font-semibold text-lg">
        Rate Your Experience
      </CardHeader>

      <CardContent className="space-y-4">
        {/* STAR RATING */}
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              size={28}
              className={`cursor-pointer transition ${
                (hover || rating) >= star
                  ? "fill-yellow-400 text-yellow-400"
                  : "text-gray-300"
              }`}
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(0)}
              onClick={() => setRating(star)}
            />
          ))}
        </div>

        {/* REVIEW */}
        <Textarea
          placeholder="Write your review here..."
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
          rows={4}
          required
        />

        {/* SUBMIT */}
        <Button onClick={submitReview} disabled={loading}>
          {loading ? "Submitting..." : "Submit Review"}
        </Button>
      </CardContent>
    </Card>
  );
}
