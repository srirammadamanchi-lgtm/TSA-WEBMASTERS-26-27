// A tiny "language model": counts which word follows which in the practice text, then builds a sentence from those counts.
// All numbers are computed live from the text on screen, so editing the text changes the table.
import { useMemo, useState } from 'react'
import { CREDITS } from '../../game'
import { awardOnce, useProfile } from '../../profile'

const STARTER =
  'the cat sat on the mat. the cat chased the mouse. the dog sat on the rug. the dog chased the cat. a mouse sat on the mat.'

function countFollowers(text) {
  const table = new Map()
  for (const sentence of text.toLowerCase().split(/[.!?]+/)) {
    const words = sentence.match(/[a-z']+/g) ?? []
    for (let i = 0; i < words.length - 1; i++) {
      const next = table.get(words[i]) ?? new Map()
      next.set(words[i + 1], (next.get(words[i + 1]) ?? 0) + 1)
      table.set(words[i], next)
    }
  }
  return table
}

function pickWeighted(followers) {
  let roll = Math.random() * [...followers.values()].reduce((a, b) => a + b, 0)
  for (const [word, count] of followers) {
    roll -= count
    if (roll < 0) return word
  }
  return [...followers.keys()][0]
}

export default function NextWordDemo() {
  const { awarded } = useProfile()
  const [text, setText] = useState(STARTER)
  const [sentence, setSentence] = useState(['the'])
  const table = useMemo(() => countFollowers(text), [text])

  const current = sentence.at(-1)
  const followers = table.get(current)
  const total = followers ? [...followers.values()].reduce((a, b) => a + b, 0) : 0
  const rows = followers ? [...followers].sort((a, b) => b[1] - a[1]) : []
  const earned = awarded.includes('nextword-demo')

  const pick = () => {
    if (!followers) return
    const next = [...sentence, pickWeighted(followers)]
    setSentence(next)
    if (next.length >= 6) awardOnce('nextword-demo', CREDITS.nextWord)
  }

  return (
    <section aria-labelledby="nw-title" className="card space-y-4">
      <h3 id="nw-title" className="font-display text-xl">
        Next-word machine
      </h3>

      <div>
        <label htmlFor="nw-text" className="font-semibold">
          Practice text (edit it and watch the table change)
        </label>
        <textarea
          id="nw-text"
          rows={4}
          value={text}
          onChange={(e) => {
            setText(e.target.value)
            setSentence(['the'])
          }}
          className="mt-2 w-full rounded-lg border border-line bg-surface p-3 text-ink"
        />
      </div>

      <p aria-live="polite" className="font-display text-2xl">
        {sentence.join(' ')}
        <span className="text-muted"> …</span>
      </p>

      {followers ? (
        <table className="w-full text-left">
          <caption className="pb-2 text-left text-sm text-muted">
            Words that follow “{current}” in the practice text ({total} {total === 1 ? 'time' : 'times'})
          </caption>
          <thead>
            <tr className="text-sm text-muted">
              <th scope="col" className="py-1 pr-4 font-semibold">
                Next word
              </th>
              <th scope="col" className="py-1 pr-4 font-semibold">
                Count
              </th>
              <th scope="col" className="py-1 font-semibold">
                Chance
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([word, count]) => (
              <tr key={word} className="border-t border-line">
                <td className="py-1 pr-4 font-semibold">{word}</td>
                <td className="py-1 pr-4">{count}</td>
                <td className="py-1">{Math.round((count / total) * 100)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="text-muted">
          No word follows “{current}” in the practice text, so the machine is stuck. Start over or add more text.
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className="btn" onClick={pick} disabled={!followers}>
          Pick the next word
        </button>
        <button type="button" className="btn" onClick={() => setSentence(['the'])}>
          Start over
        </button>
        <span className="text-sm text-muted">
          {earned ? 'Lab credits earned.' : `Build a sentence of 6 words to earn ${CREDITS.nextWord} credits.`}
        </span>
      </div>
    </section>
  )
}
