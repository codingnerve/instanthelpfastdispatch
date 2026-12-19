"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

type Item = { href: string; label: string };

/** Every service, one tap away. Scrolls sideways on small screens. */
export function ServiceNav({ items }: { items: Item[] }) {
  const pathname = usePathname();
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const ul = list.current;
    const current = ul?.querySelector<HTMLElement>("[aria-current]");
    if (ul && current) ul.scrollLeft = current.offsetLeft - (ul.clientWidth - current.offsetWidth) / 2;
  }, [pathname]);

  return (
    <nav aria-label="Services" className="bg-navy text-white">
      <ul
        ref={list}
        className="wrap relative flex overflow-x-auto px-2! whitespace-nowrap [scrollbar-width:none] md:justify-between md:px-5!"
      >
        {items.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className="block border-b-4 border-transparent px-3 pt-2.5 pb-1.5 font-semibold hover:border-mist focus-visible:-outline-offset-4 aria-[current]:border-orange"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
