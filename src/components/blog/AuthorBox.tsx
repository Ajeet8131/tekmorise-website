import type { BlogAuthor } from '@/data/blog/posts'

export function AuthorBox({ author }: { author: BlogAuthor }) {
  return (
    <div className="flex items-start gap-5 rounded-2xl border border-slate-200 bg-slate-50 p-7">
      <div
        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-violet-600 text-base font-bold text-white"
        aria-hidden="true"
      >
        {author.avatarInitials}
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Written By
        </p>
        <p className="mt-1 text-base font-semibold text-slate-900">{author.name}</p>
        <p className="text-sm text-indigo-600">{author.role}</p>
        <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-slate-600">{author.bio}</p>
      </div>
    </div>
  )
}
