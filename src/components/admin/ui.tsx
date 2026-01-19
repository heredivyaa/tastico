/* ================= UI HELPERS ================= */

type SectionProps = {
  title: string;
  children: React.ReactNode;
};

export const Section = ({ title, children }: SectionProps) => (
  <div className="space-y-2">
    <h2 className="text-lg sm:text-xl font-semibold">{title}</h2>
    {children}
  </div>
);

type GridProps = {
  children: React.ReactNode;
};

export const Grid = ({ children }: GridProps) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    {children}
  </div>
);

type ItemProps = {
  label: string;
  children?: React.ReactNode;
};

export const Item = ({ label, children }: ItemProps) => (
  <div>
    <p className="text-xs text-gray-500">{label}</p>
    <p className="font-medium text-sm">{children ?? "-"}</p>
  </div>
);

type ImageBoxProps = {
  label: string;
  url?: string;
};

export const ImageBox = ({ label, url }: ImageBoxProps) => (
  <div>
    <p className="text-xs text-gray-500 mb-1">{label}</p>
    {url ? (
      <img
        src={url}
        alt={label}
        className="w-full h-40 sm:h-48 object-cover rounded border"
      />
    ) : (
      <p className="text-gray-400 text-sm">Not uploaded</p>
    )}
  </div>
);
