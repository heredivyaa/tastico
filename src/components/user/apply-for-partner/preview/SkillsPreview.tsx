type Props = {
  skills?: {
    id: string;
    category: string;
    detail: string;
  }[];
};

export default function SkillsPreview({ skills }: Props) {
  return (
    <section className="bg-white rounded-2xl shadow-sm p-6 space-y-2">
      <h2 className="font-semibold text-gray-800">
        Skills / कौशल
      </h2>

      {skills?.length ? (
        <ul className="list-disc ml-5 text-sm">
          {skills.map((s) => (
            <li key={s.id}>
              <b>{s.category}</b> – {s.detail}
            </li>
          ))}
        </ul>
      ) : (
        <p>—</p>
      )}
    </section>
  );
}
