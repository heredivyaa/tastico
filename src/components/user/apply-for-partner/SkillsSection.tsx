import { Input } from "@/components/ui/input";

type Props = {
  value: string;
  category?: string; // CHEF | COOK | CLEANER etc.
  onChange: (val: string) => void;
};

const SKILL_SUGGESTIONS: Record<string, string[]> = {
  CHEF: [
    "Menu Planning",
    "Food Presentation",
    "Inventory Management",
    "Knife Skills",
    "Kitchen Hygiene",
  ],
  COOK: [
    "Food Preparation",
    "Basic Cooking",
    "Recipe Following",
    "Time Management",
    "Kitchen Safety",
  ],
  CLEANER: [
    "Deep Cleaning",
    "Sanitization",
    "Chemical Handling",
    "Waste Management",
    "Time Management",
  ],
  BARTENDER: [
    "Mixology",
    "Customer Service",
    "Inventory Handling",
    "Bar Setup",
  ],
  WAITER: [
    "Customer Service",
    "Order Management",
    "Table Setup",
    "Communication Skills",
  ],
};

export default function SkillsSection({
  value,
  category,
  onChange,
}: Props) {
  const selectedSkills = value
    ? value.split(",").map((s) => s.trim())
    : [];

  const toggleSkill = (skill: string) => {
    const updated = selectedSkills.includes(skill)
      ? selectedSkills.filter((s) => s !== skill)
      : [...selectedSkills, skill];

    onChange(updated.join(", "));
  };

  const suggestions = category
    ? SKILL_SUGGESTIONS[category] ?? []
    : [];

  return (
    <section className="bg-card border border-border rounded-xl p-6 space-y-4">
      <h2 className="font-semibold text-foreground">
        Skills
      </h2>

      {/* Manual Input */}
      <Input
        placeholder="Describe your skills (comma separated)"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-11"
      />

      {/* Suggested Skills */}
      {suggestions.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">
            Suggested Skills
          </p>

          <div className="flex flex-wrap gap-2">
            {suggestions.map((skill) => {
              const active = selectedSkills.includes(skill);

              return (
                <button
                  key={skill}
                  type="button"
                  onClick={() => toggleSkill(skill)}
                  className={`px-4 py-1.5 rounded-full text-sm border transition
                    ${
                      active
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-muted text-foreground border-border hover:bg-muted/70"
                    }`}
                >
                  {skill}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
