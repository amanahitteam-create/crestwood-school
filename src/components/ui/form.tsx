export const FormField = ({
  label,
  type = "text",
  textarea = false,
  required = false,
}: {
  label: string;
  type?: string;
  textarea?: boolean;
  required?: boolean;
}) => (
  <label className="label">
    {label}
    {textarea ? (
      <textarea className="field min-h-32 resize-y" required={required} />
    ) : (
      <input className="field" type={type} required={required} />
    )}
  </label>
);

export const PlaceholderForm = ({
  fields,
  submit = "Submit",
}: {
  fields: string[];
  submit?: string;
}) => (
  <form
    className="card grid gap-5 p-6 md:grid-cols-2 md:p-9"
    onSubmit={(event) => event.preventDefault()}
  >
    {fields.map((field, index) => (
      <FormField
        key={field}
        label={field}
        textarea={field === "Message" || field === "Notes"}
        type={
          field.toLowerCase().includes("email")
            ? "email"
            : field.toLowerCase().includes("date")
              ? "date"
              : "text"
        }
        required={index < 3}
      />
    ))}
    <button
      className="min-h-12 rounded-control bg-deep-gold px-7 text-sm font-semibold text-white hover:bg-primary-hover md:col-span-2 md:justify-self-start"
      type="submit"
    >
      {submit}
    </button>
  </form>
);

export const SimpleTable = ({
  headers,
  rows,
}: {
  headers: string[];
  rows: string[][];
}) => (
  <div className="overflow-x-auto rounded-card border border-border">
    <table className="w-full min-w-[700px] border-collapse text-left">
      <thead className="bg-navy text-ivory">
        <tr>
          {headers.map((header) => (
            <th key={header} className="px-6 py-4 text-xs font-semibold">
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, rowIndex) => (
          <tr key={rowIndex} className="border-t border-border bg-card-white">
            {row.map((cell, cellIndex) => (
              <td key={cellIndex} className="px-6 py-4 text-sm text-slate">
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export const Accordion = ({ items }: { items: Array<[string, string]> }) => (
  <div className="divide-y divide-border border-y border-border">
    {items.map(([question, answer]) => (
      <details key={question} className="group py-1">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-2 py-6 text-sm font-semibold text-ink">
          <span>{question}</span>
          <span className="text-xl text-navy group-open:rotate-45">+</span>
        </summary>
        <p className="max-w-3xl px-2 pb-6 text-sm leading-6 text-slate">
          {answer}
        </p>
      </details>
    ))}
  </div>
);
