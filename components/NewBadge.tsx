'use client'

import { useEffect, useState } from 'react'

const FRESH_DAYS = 14

/**
 * "NEW · Nov 24" while the post is under two weeks old, then just the date.
 * Checked in the browser, so the badge expires on its own without a redeploy.
 */
export default function NewBadge({ date }: { date: string }) {
  const [fresh, setFresh] = useState(false)
  useEffect(() => {
    const age = (Date.now() - new Date(date).getTime()) / 86_400_000
    setFresh(age >= 0 && age <= FRESH_DAYS)
  }, [date])
  const label = new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })
  return fresh ? (
    <span className="font-mono text-[11px] font-bold bg-[var(--highlight)] text-black rounded px-2 py-0.5">NEW · {label}</span>
  ) : (
    <span className="font-mono text-[11px] text-[var(--text-muted)]">{label}</span>
  )
}
