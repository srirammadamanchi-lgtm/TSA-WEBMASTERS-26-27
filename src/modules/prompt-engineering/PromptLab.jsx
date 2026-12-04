// A simple, honest prompt checker. It looks for five word patterns and never calls an AI service.
import { useState } from 'react'
import { CREDITS } from '../../game'
import { awardOnce, useProfile } from '../../profile'

const CHECKS = [
  {
    label: 'Names a task',
    test: (t) => t.trim().length >= 25 && /\b(explain|write|quiz|summar\w*|give|list|compare|help|create|make|describe|ask)\b/i.test(t),
  },
  {
    label: 'Says who you are or who it is for',
    test: (t) => /\b(i am|i’m|i'm|my|grade|class|student|test|exam|for a)\b/i.test(t),
  },
  {
    label: 'Asks for a format',
    test: (t) => /\b(bullets?|list|table|steps|paragraphs?|sentences|flashcards?|outline|questions?)\b/i.test(t),
  },
  {
    label: 'Sets a limit or a number',
    test: (t) => /\d|\b(under|no more than|only|at most|within|one|two|three|four|five)\b/i.test(t),
  },
  {
    label: 'Asks for an example or a way to check it',
    test: (t) => /\b(example|why|check|source|mistake|unsure|sure of|simple)\b/i.test(t),
  },
]

export default function PromptLab() {
  const { awarded } = useProfile()
  const [text, setText] = useState('')
  const results = CHECKS.map((c) => ({ label: c.label, met: c.test(text) }))
  const score = results.filter((r) => r.met).length
  const earned = awarded.includes('prompt-lab')

  // Paying inside the change handler (not an effect) keeps it a direct result of the student typing.
  const onChange = (value) => {
    setText(value)
    if (CHECKS.every((c) => c.test(value))) awardOnce('prompt-lab', CREDITS.promptLab)
  }

  return (
    <section aria-labelledby="pl-title" className="card space-y-4">
      <h3 id="pl-title" className="font-display text-xl">
        Prompt Lab
      </h3>
      <p>
        <strong>Your task:</strong> get help studying for a biology test on cells. Write the prompt you would send.
      </p>
      <div>
        <label htmlFor="pl-text" className="font-semibold">
          Your prompt
        </label>
        <textarea
          id="pl-text"
          rows={5}
          value={text}
          placeholder="Type your prompt here"
          onChange={(e) => onChange(e.target.value)}
          className="mt-2 w-full rounded-lg border border-line bg-surface p-3 text-ink"
        />
      </div>
      <ul>
        {results.map((r) => (
          <li key={r.label} className="flex justify-between gap-4 border-t border-line py-2">
            <span>{r.label}</span>
            <strong>{r.met ? 'Present' : 'Missing'}</strong>
          </li>
        ))}
      </ul>
      <p aria-live="polite" className="font-semibold">
        {score} of 5 parts present.{' '}
        <span className="font-normal text-muted">
          {earned
            ? 'Lab credits earned.'
            : score === 0
              ? `Start typing. A prompt with all five parts earns ${CREDITS.promptLab} credits.`
              : 'Add the missing parts and the score updates.'}
        </span>
      </p>
    </section>
  )
}
