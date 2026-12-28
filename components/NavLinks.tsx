'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

/** Marks the current page, and closes the phone menu once a link in it is chosen. */
export function NavLinks({ links }: { links: { href: string; label: string }[] }) {
  const path = usePathname()
  return links.map((n) => (
    <Link key={n.href} href={n.href} aria-current={path === n.href ? 'page' : undefined}
      onClick={(e) => e.currentTarget.closest('details')?.removeAttribute('open')}>{n.label}</Link>
  ))
}
