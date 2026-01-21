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
    <section className="bg-white rounded-2xl shadow-sm p-6 space-y-4">
      <h2 className="font-semibold text-gray-800">
        Service Categories / सेवा श्रेणियाँ
      </h2>

      <p className="text-sm text-gray-500">
        Select the type of service you provide / आप किस प्रकार की सेवा देते हैं
      </p>

      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => {
          const active = selected.includes(cat);
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onToggle(cat)}
              className={`px-4 py-1.5 rounded-full border text-sm transition
                ${
                  active
                    ? "bg-black text-white border-black"
                    : "bg-gray-50 hover:bg-gray-100"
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
