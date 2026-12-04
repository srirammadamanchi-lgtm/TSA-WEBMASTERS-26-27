import { useState } from 'react'
import { Link } from 'react-router'
import { SITE_NAME, modules } from '../site'
import { PALETTE } from '../palette'
import { useProgress } from '../progress'
import { ProgressBar } from '../components/ProgressBar'
import Folder from '../components/reactbits/Folder'

// One folder per module. Opening a folder shows its lessons; the links below each folder go to the module page.
export function LearnHub() {
  const [opened, setOpened] = useState(null)
  const { perModule, doneLessons, totalLessons } = useProgress()

  return (
    <>
      <title>{`Learn · ${SITE_NAME}`}</title>
      <h1 className="font-display text-4xl text-accent">Choose a folder</h1>
      <p className="mt-2 text-muted">
        Open a folder to peek inside, then pick a lesson. {doneLessons} of {totalLessons} lessons complete.
      </p>

      <ul className="mt-8 grid gap-8 sm:grid-cols-3">
        {modules.map((m, i) => (
          <li key={m.id} className="flex flex-col items-center gap-3 text-center">
            <Folder
              label={m.title}
              color={PALETTE.soft}
              items={m.lessons.slice(0, 3).map((l) => l.title)}
              onOpenChange={(open) => setOpened((cur) => (open ? m.id : cur === m.id ? null : cur))}
            />
            <p className="max-w-xs text-sm text-muted">{m.blurb}</p>
            <div className="w-full max-w-xs">
              <ProgressBar value={perModule[i].percent} label={`${m.title} progress`} />
              <p className="mt-1 text-sm text-muted">
                {perModule[i].done} of {perModule[i].total} lessons
              </p>
            </div>
            <Link to={`/modules/${m.id}`} className="btn">
              Open {m.title}
            </Link>
          </li>
        ))}
      </ul>

      <p aria-live="polite" className="mt-8 min-h-8 text-center font-display text-2xl text-ink">
        {opened && `${modules.find((m) => m.id === opened)?.title}: ${modules.find((m) => m.id === opened)?.lessons.length} lessons`}
      </p>
    </>
  )
}
