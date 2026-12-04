// Turns plain lesson data (see each module's content.js) into a lesson component with a practice quiz.
// Module owners write content in content.js; nothing here needs editing to add a lesson.
import { useState } from 'react'
import { Link } from 'react-router'
import { CREDITS } from '../game'
import { awardOnce, useProfile } from '../profile'
import { SOURCES } from '../sources'

const shuffledOrder = (n) => {
  const order = [...Array(n).keys()]
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  return order
}

// One multiple-choice question. Choices are shuffled each time the lesson opens, so the right answer
// is never in a fixed spot. A question pays credits once, even if it is answered correctly again later.
function Question({ qkey, item, number }) {
  const { awarded } = useProfile()
  const [order] = useState(() => shuffledOrder(item.options.length))
  const [picked, setPicked] = useState(null)
  const [checked, setChecked] = useState(false)
  const earlier = awarded.includes(qkey)
  const correct = earlier || (checked && picked === item.answer)
  const shown = earlier ? item.answer : picked

  const check = () => {
    setChecked(true)
    if (picked === item.answer) awardOnce(qkey, CREDITS.question)
  }

  return (
    <fieldset disabled={correct} className="card mt-4">
      <legend className="px-1 font-semibold text-muted">Question {number}</legend>
      <p className="font-semibold">{item.q}</p>
      <div className="mt-3 space-y-1">
        {order.map((i) => (
          <label key={i} className="flex min-h-11 cursor-pointer items-start gap-3 py-2">
            <input
              type="radio"
              name={qkey}
              className="mt-1 size-5 accent-white"
              checked={shown === i}
              onChange={() => {
                setPicked(i)
                setChecked(false)
              }}
            />
            <span>{item.options[i]}</span>
          </label>
        ))}
      </div>
      {correct ? (
        <p role="status" className="mt-2 font-semibold">
          Correct. {item.why}{' '}
          <span className="text-muted">{earlier && !checked ? 'Credits already earned.' : `+${CREDITS.question} credits`}</span>
        </p>
      ) : (
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <button type="button" className="btn" disabled={picked === null} onClick={check}>
            Check answer
          </button>
          {picked === null && <span className="text-sm text-muted">Pick an answer to check it.</span>}
          {checked && picked !== item.answer && (
            <span role="status" className="font-semibold">
              Not quite. Reread the lesson and try another choice.
            </span>
          )}
        </div>
      )}
    </fieldset>
  )
}

function Block({ block, demos }) {
  if (block.h) return <h2>{block.h}</h2>
  if (block.p) return <p>{block.p}</p>
  if (block.ul) {
    return (
      <ul className="list-disc space-y-2 pl-6">
        {block.ul.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    )
  }
  if (block.note) {
    return (
      <p className="card text-muted">
        <strong className="text-ink">Remember: </strong>
        {block.note}
      </p>
    )
  }
  if (block.pre) {
    return <pre className="card overflow-x-auto text-sm leading-relaxed whitespace-pre-wrap">{block.pre}</pre>
  }
  if (block.compare) {
    return (
      <dl className="card space-y-3">
        {block.compare.map(([label, text]) => (
          <div key={label}>
            <dt className="text-sm font-semibold tracking-wide text-muted uppercase">{label}</dt>
            <dd className="mt-1">{text}</dd>
          </div>
        ))}
      </dl>
    )
  }
  if (block.demo) return demos[block.demo] ?? null
  return null
}

export function makeLesson(moduleId, data, demos = {}) {
  return function LessonBody() {
    return (
      <>
        {data.blocks.map((block, i) => (
          <Block key={i} block={block} demos={demos} />
        ))}

        <h2>Check your understanding</h2>
        <p className="text-muted">Each correct answer earns {CREDITS.question} credits, once.</p>
        {data.quiz.map((item, i) => (
          <Question key={item.q} qkey={`${moduleId}/${data.id}/${i}`} item={item} number={i + 1} />
        ))}

        <p className="pt-4 text-sm text-muted">
          Sources: {data.sources.map((k) => SOURCES[k].short).join('; ')}.{' '}
          <Link to="/references" className="underline hover:text-ink">
            Full citations
          </Link>
        </p>
      </>
    )
  }
}

// Builds the `lessons` array a module needs from its content list.
export const lessonsFrom = (moduleId, content, demos) =>
  content.map((data) => ({ id: data.id, title: data.title, xp: data.xp, Component: makeLesson(moduleId, data, demos) }))
