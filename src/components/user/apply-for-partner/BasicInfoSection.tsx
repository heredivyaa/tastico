import { Input } from "@/components/ui/input";

type Props = {
  yearsOfExperience: string;
  onChange: (val: string) => void;
};

export default function BasicInfoSection({
  yearsOfExperience,
  onChange,
}: Props) {
  return (
    <section className="bg-white rounded-2xl shadow-sm p-6 space-y-4">
      <h2 className="font-semibold text-gray-800">
        Basic Information / मूल जानकारी
      </h2>

      <Input
        type="number"
        placeholder="Years of Experience / कितने साल से काम कर रहे हैं"
        value={yearsOfExperience}
        onChange={(e) => onChange(e.target.value)}
      />
    </section>
  );
}
