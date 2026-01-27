type Props = {
  previews: {
    aadhaarFront?: string;
    aadhaarBack?: string;
    certificate?: string;
  };
  onPreview: (
    e: React.ChangeEvent<HTMLInputElement>,
    key: "aadhaarFront" | "aadhaarBack" | "certificate"
  ) => void;
};

export default function DocumentUploadSection({
  previews,
  onPreview,
}: Props) {
  const docs = [
    {
      label: "Aadhaar Card (Front) / आधार कार्ड (आगे की फोटो)",
      name: "aadhaarFront",
      required: true,
    },
    {
      label: "Aadhaar Card (Back) / आधार कार्ड (पीछे की फोटो)",
      name: "aadhaarBack",
      required: true,
    },
    {
      label: "Certificate (Optional) / प्रमाण पत्र (वैकल्पिक)",
      name: "certificate",
      required: false,
    },
  ];

  return (
    <section className="space-y-4">
      <h2 className="font-semibold text-foreground">
        Identity Documents / पहचान दस्तावेज़
      </h2>

      <p className="text-sm text-muted-foreground">
        Please upload clear photos of your documents / <br />
        कृपया दस्तावेज़ों की साफ़ फोटो अपलोड करें
      </p>

      {docs.map((doc) => {
        const preview =
          previews[doc.name as keyof typeof previews];

        return (
          <div key={doc.name} className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              {doc.label}
              {doc.required && (
                <span className="text-error-500 ml-1">*</span>
              )}
            </label>

            <input
              type="file"
              name={doc.name}
              accept="image/*,application/pdf"
              required={doc.required}
              onChange={(e) =>
                onPreview(e, doc.name as any)
              }
              className="
                block w-full text-sm
                text-foreground
                file:mr-4 file:py-2 file:px-4
                file:rounded-md
                file:border file:border-border
                file:bg-muted
                file:text-foreground
                hover:file:bg-accent
                cursor-pointer
              "
            />

            {preview && (
              <div className="mt-2 w-40 p-2 rounded-xl border border-border bg-muted">
                <img
                  src={preview}
                  alt={`${doc.label} preview`}
                  className="w-full h-28 object-cover rounded-lg"
                />
              </div>
            )}
          </div>
        );
      })}
    </section>
  );
}
