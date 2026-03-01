import { Input } from "@/components/ui/input";

type Props = {
  address: {
    line1: string;
    pinCode: string;
    cityId: string;
  };
  cities: any[];
  onChange: (key: string, value: string) => void;
};

export default function AddressSection({
  address,
  cities,
  onChange,
}: Props) {
  return (
    <section className="bg-card border border-border rounded-xl p-6 space-y-4">
      <h2 className="font-semibold text-foreground">
        Address Details / पता विवरण
      </h2>

      <Input
        placeholder="Address Line / घर का पता"
        value={address.line1}
        onChange={(e) => onChange("line1", e.target.value)}
        className="h-11"
      />

      <Input
        type="number"
        placeholder="Pin Code / पिन कोड"
        value={address.pinCode}
        onChange={(e) => onChange("pinCode", e.target.value)}
        className="h-11"
      />

      <select
        value={address.cityId}
        onChange={(e) => onChange("cityId", e.target.value)}
        className="
          w-full h-11 rounded-md border border-border
          bg-background px-3 text-sm
          text-foreground
          focus:outline-none focus:ring-2 focus:ring-primary
        "
      >
        <option value="">
          Select City / जिस शहर में आप अपनी सेवाएँ देना चाहते हैं
        </option>

        {cities.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name} ({c.state})
          </option>
        ))}
      </select>
    </section>
  );
}
  
