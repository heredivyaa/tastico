type Props = {
  categories: string[];
  selected: string[];
  onToggle: (cat: string) => void;
};

const CATEGORY_LABELS: Record<string, string> = {
  CHEF: "Chef / शेफ",
  COOK: "Cook / रसोइया",
  BARTENDER: "Bartender / बारटेंडर",
  WAITER: "Waiter / वेटर",
  CLEANER: "Cleaner / सफाई कर्मचारी",
};

export default function ServiceCategorySelector({
  categories,
  selected,
  onToggle,
}: Props) {
  return (
    <section className="bg-card border border-border rounded-xl p-6 space-y-3">
      <h2 className="font-semibold text-foreground">
        Service Categories / सेवा श्रेणियाँ
      </h2>

      <p className="text-sm text-muted-foreground">
        Select the type of service you provide / आप किस प्रकार की सेवा देते हैं
      </p>

      <div className="flex flex-wrap gap-2 pt-1">
        {categories.map((cat) => {
          const active = selected.includes(cat);

          return (
            <button
              key={cat}
              type="button"
              onClick={() => onToggle(cat)}
              className={`px-4 py-1.5 rounded-full text-sm border transition
                ${
                  active
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-muted text-foreground border-border hover:bg-muted/70"
                }`}
            >
              {CATEGORY_LABELS[cat] ?? cat}
            </button>
          );
        })}
      </div>
    </section>
  );
}
