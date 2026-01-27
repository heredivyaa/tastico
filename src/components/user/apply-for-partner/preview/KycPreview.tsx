import Link from "next/link";
import { Button } from "@/components/ui/button";

type Props = {
  documents: any;
  profileId: string;
};

export default function KycPreview({ documents, profileId }: Props) {
  if (!documents) return null;

  return (
    <section className="card space-y-5">
      {/* HEADER + EDIT */}
      <div className="flex justify-between items-center">
        <h2 className="font-semibold text-foreground">
          KYC Details / केवाईसी विवरण
        </h2>

        <Link href={`/user/apply-for-partner/kyc/${profileId}`}>
          <Button
            variant="outline"
            size="sm"
            className="rounded-full text-sm"
          >
            Edit KYC / बदलाव करें
          </Button>
        </Link>
      </div>

      <p className="text-sm text-muted-foreground">
        Review your submitted KYC information <br />
        अपनी केवाईसी जानकारी जाँच लें
      </p>

      {/* TEXT DETAILS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-foreground">
        <p>
          <span className="font-medium">Aadhaar / आधार:</span>{" "}
          {documents.aadhaarNumber ?? "—"}
        </p>

        <p>
          <span className="font-medium">PAN / पैन:</span>{" "}
          {documents.panNumber ?? "—"}
        </p>

        <p>
          <span className="font-medium">Bank / बैंक:</span>{" "}
          {documents.bankAccountNumber ?? "—"}
        </p>

        <p>
          <span className="font-medium">IFSC / आईएफएससी:</span>{" "}
          {documents.ifscCode ?? "—"}
        </p>

        <p>
          <span className="font-medium">UPI / यूपीआई:</span>{" "}
          {documents.upiId ?? "—"}
        </p>
      </div>

      {/* DOCUMENT IMAGES */}
      <div className="pt-3 space-y-2">
        <h3 className="text-sm font-medium text-foreground">
          Uploaded Documents / अपलोड किए गए दस्तावेज़
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {documents.aadhaarFront?.url && (
            <DocumentImage
              label="Aadhaar Front / आधार (आगे)"
              src={documents.aadhaarFront.url}
            />
          )}

          {documents.aadhaarBack?.url && (
            <DocumentImage
              label="Aadhaar Back / आधार (पीछे)"
              src={documents.aadhaarBack.url}
            />
          )}

          {documents.certificationImage?.url && (
            <DocumentImage
              label="Certificate / प्रमाण पत्र"
              src={documents.certificationImage.url}
            />
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------------- DOCUMENT IMAGE ---------------- */

function DocumentImage({
  label,
  src,
}: {
  label: string;
  src: string;
}) {
  return (
    <div className="space-y-1">
      <p className="text-xs text-muted-foreground">
        {label}
      </p>

      <img
        src={src}
        alt={label}
        className="
          h-32 w-full object-cover
          rounded-xl
          border border-border
          bg-muted
        "
      />
    </div>
  );
}
