import Link from "next/link";

export type Crumb = { name: string; href?: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <ol>
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={item.name}>
              {item.href && !last ? <Link href={item.href}>{item.name}</Link> : <span>{item.name}</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
