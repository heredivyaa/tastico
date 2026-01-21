import Link from "next/link";
import { Button } from "@/components/ui/button";

type Props = {
  documents: any;
  profileId: string;
};

const maskAadhaar = (num?: string) =>
  num ? `XXXX-XXXX-${num.slice(-4)}` : "—";

export default function KycPreview({ documents, profileId }: Props) {
  if (!documents) return null;

  return (
    <section className="bg-white rounded-2xl shadow-sm p-6 space-y-5">
      
      {/* EDIT CTA */}
      <div className="flex justify-between items-center">
        <h2 className="font-semibold text-gray-800">
          KYC Details / केवाईसी विवरण
        </h2>

        <Link href={`/user/apply-for-partner/kyc/${profileId}`}>
          <Button
            variant="outline"
            size="sm"
            className="rounded-full text-sm text-blue-600"
          >
            Edit KYC / बदलाव करें
          </Button>
        </Link>
      </div>

      <p className="text-sm text-gray-500">
        Review your submitted KYC information <br />
        अपनी केवाईसी जानकारी जाँच लें
      </p>

      {/* TEXT DETAILS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
        <p>
          <span className="font-medium">Aadhaar / आधार:</span>{" "}
          {maskAadhaar(documents.aadhaarNumber)}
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
      <div className="pt-3">
        <h3 className="text-sm font-medium text-gray-700 mb-2">
          Uploaded Documents / अपलोड किए गए दस्तावेज़
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {documents.aadhaarFront?.url && (
            <div>
              <p className="text-xs text-gray-500 mb-1">
                Aadhaar Front / आधार (आगे)
              </p>
              <img
                src={documents.aadhaarFront.url}
                alt="Aadhaar Front"
                className="h-32 w-full object-cover rounded-xl border"
              />
            </div>
          )}

          {documents.aadhaarBack?.url && (
            <div>
              <p className="text-xs text-gray-500 mb-1">
                Aadhaar Back / आधार (पीछे)
              </p>
              <img
                src={documents.aadhaarBack.url}
                alt="Aadhaar Back"
                className="h-32 w-full object-cover rounded-xl border"
              />
            </div>
          )}

          {documents.certificationImage?.url && (
            <div>
              <p className="text-xs text-gray-500 mb-1">
                Certificate / प्रमाण पत्र
              </p>
              <img
                src={documents.certificationImage.url}
                alt="Certificate"
                className="h-32 w-full object-cover rounded-xl border"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
