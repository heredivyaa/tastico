import { Input } from "@/components/ui/input";

type Props = {
  cuisines: any[];
  expertise: string;
  onChange: (val: string) => void;
};

export default function CuisineSelector({
  cuisines,
  expertise,
  onChange,
}: Props) {
  const selected = expertise
    ? expertise.split(",").map((c) => c.trim())
    : [];

  const toggleCuisine = (name: string) => {
    const updated = selected.includes(name)
      ? selected.filter((c) => c !== name)
      : [...selected, name];

    onChange(updated.join(", "));
  };

  return (
    <section className="bg-card border border-border rounded-xl p-6 space-y-4">
      <h2 className="font-semibold text-foreground">
        Expertise (Cuisines)
      </h2>

      {/* Manual Input */}
      <Input
        placeholder="Enter cuisines (comma separated)"
        value={expertise}
        onChange={(e) => onChange(e.target.value)}
        className="h-11"
      />

      {/* Suggested Cuisines */}
      <div className="space-y-2">
        <p className="text-sm font-medium text-muted-foreground">
          Suggested Cuisines
        </p>

        <div className="flex flex-wrap gap-2">
          {cuisines.map((c) => {
            const active = selected.includes(c.name);

            return (
              <button
                key={c.id}
                type="button"
                onClick={() => toggleCuisine(c.name)}
                className={`px-4 py-1.5 rounded-full text-sm border transition
                  ${
                    active
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-muted text-foreground border-border hover:bg-muted/70"
                  }`}
              >
                {c.name}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
