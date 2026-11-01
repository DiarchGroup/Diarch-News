import Link from 'next/link';
import { FiChevronRight, FiHome } from 'react-icons/fi';

interface BreadcrumbItem {
  label: string;
  href: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  const isHindi = items[0]?.href.startsWith('/hindi');
  const visibleItems = isHindi && items[0].href === '/hindi' ? items.slice(1) : items;
  return (
    <nav aria-label="Breadcrumb" className="py-2">
      <ol
        className="flex items-center gap-1.5 text-xs text-[var(--color-text-tertiary)] flex-wrap"
        itemScope
        itemType="https://schema.org/BreadcrumbList"
      >
        <li
          className="flex items-center gap-1.5"
          itemProp="itemListElement"
          itemScope
          itemType="https://schema.org/ListItem"
        >
          <Link
            href={isHindi ? "/" : "/english"}
            className="flex items-center gap-1 hover:text-[var(--color-brand-crimson)] transition-colors"
            itemProp="item"
          >
            <FiHome className="w-3 h-3" />
            <span itemProp="name">{isHindi ? 'मुखपृष्ठ' : 'Home'}</span>
          </Link>
          <meta itemProp="position" content="1" />
        </li>

        {visibleItems.map((item, index) => (
          <li
            key={item.href}
            className="flex items-center gap-1.5"
            itemProp="itemListElement"
            itemScope
            itemType="https://schema.org/ListItem"
          >
            <FiChevronRight className="w-3 h-3 text-[var(--color-border-strong)]" />
            {index === visibleItems.length - 1 ? (
              <span className="font-medium text-[var(--color-text-secondary)] line-clamp-1" itemProp="name">
                {item.label}
              </span>
            ) : (
              <Link
                href={item.href}
                className="hover:text-[var(--color-brand-crimson)] transition-colors"
                itemProp="item"
              >
                <span itemProp="name">{item.label}</span>
              </Link>
            )}
            <meta itemProp="position" content={String(index + 2)} />
          </li>
        ))}
      </ol>
    </nav>
  );
}
