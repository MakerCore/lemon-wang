import type { Metadata } from 'next'
import Link from 'next/link'
import { toolsLinks } from '@/lib/navigation'

export const metadata: Metadata = {
  title: 'Tools',
  alternates: { canonical: '/tools' },
}

export default function ToolsPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="font-mono text-2xl text-[var(--highlight)] mb-8">Tools</h1>
      <ul className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
        {toolsLinks.map(({ href, label }) => (
          <li key={href}>
            <Link href={href} className="block py-4 font-mono text-white hover:text-[var(--highlight)]">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
