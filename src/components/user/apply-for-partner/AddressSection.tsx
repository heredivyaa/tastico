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
    <section className="bg-white rounded-2xl shadow-sm p-6 space-y-4">
      <h2 className="font-semibold text-gray-800">
        Address Details / पता विवरण
      </h2>

      <Input
        placeholder="Address Line / घर का पता"
        value={address.line1}
        onChange={(e) => onChange("line1", e.target.value)}
      />

      <Input
        type="number"
        placeholder="Pin Code / पिन कोड"
        value={address.pinCode}
        onChange={(e) => onChange("pinCode", e.target.value)}
      />

      <select
        className="w-full border rounded-md p-2 text-sm"
        value={address.cityId}
        onChange={(e) => onChange("cityId", e.target.value)}
      >
        <option value="">
          Select City / जिस शहर में आप अपनी सेवाएँ देना चाहते हैं, उसे चुनें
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
