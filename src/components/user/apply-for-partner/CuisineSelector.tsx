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
    <section className="bg-white rounded-2xl shadow-sm p-6 space-y-4">
      <h2 className="font-semibold text-gray-800">
        Expertise (Cuisines)
      </h2>

      {/* Manual Input */}
      <Input
        placeholder="Enter cuisines (comma separated)"
        value={expertise}
        onChange={(e) => onChange(e.target.value)}
      />

      {/* Suggested Cuisines */}
      <div>
        <p className="text-sm font-medium mb-2">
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
                className={`px-4 py-1.5 rounded-full border text-sm transition
                  ${
                    active
                      ? "bg-black text-white border-black"
                      : "bg-gray-50 hover:bg-gray-100"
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
