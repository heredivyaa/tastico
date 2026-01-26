/* ================= UI HELPERS ================= */

type SectionProps = {
  title: string;
  children: React.ReactNode;
};

export const Section = ({ title, children }: SectionProps) => (
  <div className="space-y-3 bg-card border border-border p-4 rounded-2xl">
    <h2 className="text-lg sm:text-xl font-semibold text-foreground">
      {title}
    </h2>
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
  <div className="space-y-0.5">
    <p className="text-xs text-muted-foreground">
      {label}
    </p>
    <p className="font-medium text-sm text-foreground">
      {children ?? "-"}
    </p>
  </div>
);

type ImageBoxProps = {
  label: string;
  url?: string;
};

export const ImageBox = ({ label, url }: ImageBoxProps) => (
  <div className="space-y-1">
    <p className="text-xs text-muted-foreground">
      {label}
    </p>

    {url ? (
      <img
        src={url}
        alt={label}
        className="w-full h-40 sm:h-56 object-cover rounded-lg
          border border-border bg-muted"
      />
    ) : (
      <p className="text-muted-foreground text-sm">
        Not uploaded
      </p>
    )}
  </div>
);
