import { Button } from "@/components/ui/button";
import Link from "next/link";

type Props = {
  yearsOfExperience?: number;
  expertise?: string;
  serviceCategories?: string[];
};

export default function BasicDetailsPreview({
  yearsOfExperience,
  expertise,
  serviceCategories,
}: Props) {
  return (
    <section className="bg-white rounded-2xl shadow-sm p-6 space-y-4">

      {/* HEADER + EDIT */}
      <div className="flex justify-between items-center">
        <h2 className="font-semibold text-gray-800">
          Basic Details / मूल जानकारी
        </h2>

        <Link href={`/user/apply-for-partner/step-2`}>
          <Button
            variant="outline"
            size="sm"
            className="rounded-full text-sm text-blue-600"
          >
            Edit Details / बदलाव करें
          </Button>
        </Link>
      </div>

      {/* CONTENT */}
      <div className="space-y-2 text-sm">
        <p>
          <span className="font-medium">
            Experience / अनुभव:
          </span>{" "}
          {yearsOfExperience ?? "—"} years
        </p>

        <p>
          <span className="font-medium">
            Expertise / विशेषज्ञता:
          </span>{" "}
          {expertise ?? "—"}
        </p>

        <p>
          <span className="font-medium">
            Categories / सेवा श्रेणियाँ:
          </span>{" "}
          {serviceCategories?.length
            ? serviceCategories.join(", ")
            : "—"}
        </p>
      </div>
    </section>
  );
}
