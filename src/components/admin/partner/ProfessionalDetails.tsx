    import { Section, Grid, Item } from "@/components/admin/ui";

export default function ProfessionalDetails({ partner }: { partner: any }) {
  const {
    yearsOfExperience,
    expertise,
    serviceCategories,
    preferredLocations,
    skills = [],
  } = partner;

  return (
    <Section title="Professional Details">
      <Grid>
        <Item label="Experience">{yearsOfExperience} years</Item>
        <Item label="Expertise">{expertise}</Item>
        <Item label="Categories">
          {serviceCategories?.join(", ")}
        </Item>
        <Item label="Preferred Locations">
          {preferredLocations?.join(", ")}
        </Item>
      </Grid>

      <Section title="Skills">
        {skills.length ? (
          <ul className="list-disc pl-5 text-sm">
            {skills.map((s: any) => (
              <li key={s.id}>
                <b>{s.category}</b> – {s.detail}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500">No skills added</p>
        )}
      </Section>
    </Section>
  );
}
