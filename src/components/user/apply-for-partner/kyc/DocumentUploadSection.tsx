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
      <h2 className="font-semibold text-gray-800">
        Identity Documents / पहचान दस्तावेज़
      </h2>

      <p className="text-sm text-gray-500">
        Please upload clear photos of your documents /
        कृपया दस्तावेज़ों की साफ़ फोटो अपलोड करें
      </p>

      {docs.map((doc) => (
        <div key={doc.name} className="space-y-2">
          <label className="text-sm font-medium">
            {doc.label}
          </label>

          <input
            type="file"
            name={doc.name}
            accept="image/*,application/pdf"
            required={doc.required}
            onChange={(e) => onPreview(e, doc.name as any)}
            className="block w-full text-sm text-blue-700"
          />

          {previews[doc.name as keyof typeof previews] && (
            <div className="mt-2 border rounded-xl p-2 w-40">
              <img
                src={previews[doc.name as keyof typeof previews]}
                alt="preview"
                className="w-full h-28 object-cover rounded-lg"
              />
            </div>
          )}
        </div>
      ))}
    </section>
  );
}
