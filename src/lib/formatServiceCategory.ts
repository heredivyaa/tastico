/**
 * Converts a raw ServiceCategory enum value to a human-readable label.
 *
 * CHEF     → Chef
 * COOK     → Cook
 * SINGER   → Singer
 * BARTENDER → Bartender
 * WAITER   → Waiter
 * CLEANER  → Cleaner
 *
 * Falls back to title-case of the raw string for any unknown value.
 */
const SERVICE_LABELS: Record<string, string> = {
    CHEF: "Chef",
    COOK: "Cook",
    SINGER: "Singer",
    BARTENDER: "Bartender",
    WAITER: "Waiter",
    CLEANER: "Cleaner",
};

export function formatServiceCategory(value: string): string {
    return SERVICE_LABELS[value] ?? toTitleCase(value);
}

/** Formats an array of service categories, e.g. ["CHEF","COOK"] → "Chef, Cook" */
export function formatServiceCategories(values: string[]): string {
    return values.map(formatServiceCategory).join(", ");
}

function toTitleCase(str: string): string {
    return str
        .toLowerCase()
        .replace(/_/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase());
}
