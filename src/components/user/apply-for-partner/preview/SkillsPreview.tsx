type Props = {
  skills?: {
    id: string;
    category: string;
    detail: string;
  }[];
};

export default function SkillsPreview({ skills }: Props) {
  return (
    <section className="card space-y-2">
      <h2 className="font-semibold text-foreground">
        Skills / कौशल
      </h2>

      {skills?.length ? (
        <ul className="list-disc ml-5 text-sm text-foreground space-y-1">
          {skills.map((s) => (
            <li key={s.id}>
              <span className="font-medium">
                {s.category}
              </span>{" "}
              <span className="text-muted-foreground">
                – {s.detail}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted-foreground">—</p>
      )}
    </section>
  );
}
