import { benefits } from "@/content/entulho";

export function Benefits() {
  return (
    <div className="benefits">
      <ul className="container benefits-list">
        {benefits.map(({ icon: Icon, label }) => (
          <li key={label}>
            <Icon size={20} aria-hidden /> {label}
          </li>
        ))}
      </ul>
    </div>
  );
}
