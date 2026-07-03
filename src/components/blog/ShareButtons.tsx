'use client'

import { useState } from 'react'
import { Linkedin, X, Link2, Check } from 'lucide-react'

const iconBtn = [
  'inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500',
  'transition-colors duration-150 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2',
].join(' ')

export function ShareButtons({ title }: { title: string }) {
  const [copied, setCopied] = useState(false)

  const openShare = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer,width=600,height=500')
  }

  const shareLinkedIn = () => {
    const url = new URL('https://www.linkedin.com/sharing/share-offsite/')
    url.searchParams.set('url', window.location.href)
    openShare(url.toString())
  }

  const shareX = () => {
    const url = new URL('https://twitter.com/intent/tweet')
    url.searchParams.set('text', title)
    url.searchParams.set('url', window.location.href)
    openShare(url.toString())
  }

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard API unavailable — silently ignore, buttons remain functional otherwise.
    }
  }

  return (
    <div className="flex items-center gap-2" role="group" aria-label="Share this article">
      <button type="button" onClick={shareLinkedIn} aria-label="Share on LinkedIn" className={iconBtn}>
        <Linkedin className="h-4 w-4" aria-hidden="true" strokeWidth={1.75} />
      </button>
      <button type="button" onClick={shareX} aria-label="Share on X" className={iconBtn}>
        <X className="h-4 w-4" aria-hidden="true" strokeWidth={1.75} />
      </button>
      <button
        type="button"
        onClick={copyLink}
        aria-label="Copy link"
        className={[iconBtn, copied ? '!border-green-200 !bg-green-50 !text-green-600' : ''].join(' ')}
      >
        {copied ? (
          <Check className="h-4 w-4" aria-hidden="true" strokeWidth={2} />
        ) : (
          <Link2 className="h-4 w-4" aria-hidden="true" strokeWidth={1.75} />
        )}
      </button>
      {copied && (
        <span role="status" className="text-xs font-medium text-green-600">
          Copied!
        </span>
      )}
    </div>
  )
}
