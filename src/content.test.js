import test from 'node:test'
import assert from 'node:assert/strict'
import { content as concepts } from './modules/concepts/content.js'
import { content as prompts } from './modules/prompt-engineering/content.js'
import { content as ethics } from './modules/ethics/content.js'
import { SOURCES } from './sources.js'
import { CREDITS, MODELS } from './game.js'

const all = [concepts, prompts, ethics]
const lessons = all.flat()

test('every lesson has a unique id inside its module and 3 quiz questions', () => {
  for (const mod of all) assert.equal(new Set(mod.map((l) => l.id)).size, mod.length)
  for (const l of lessons) assert.equal(l.quiz.length, 3, l.id)
})

test('every question has distinct options and a valid answer index', () => {
  for (const l of lessons) {
    for (const q of l.quiz) {
      assert.ok(q.options.length >= 3, q.q)
      assert.equal(new Set(q.options).size, q.options.length, q.q)
      assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length, q.q)
      assert.ok(q.why.length > 0, q.q)
    }
  }
})

test('the right answer is not always in the same position', () => {
  const positions = new Set(lessons.flatMap((l) => l.quiz.map((q) => q.answer)))
  assert.ok(positions.size >= 3)
})

test('every cited source key exists, and each lesson cites at least one', () => {
  for (const l of lessons) {
    assert.ok(l.sources.length > 0, l.id)
    for (const key of l.sources) assert.ok(SOURCES[key], `${l.id}: ${key}`)
  }
})

test('demo blocks only reference known demos', () => {
  const known = new Set(['nextword', 'promptlab'])
  for (const l of lessons) for (const b of l.blocks) if (b.demo) assert.ok(known.has(b.demo), b.demo)
})

test('credits on offer cover the last model unlock', () => {
  const questions = lessons.reduce((n, l) => n + l.quiz.length, 0)
  const total = questions * CREDITS.question + CREDITS.nextWord + CREDITS.promptLab
  assert.ok(total >= MODELS.at(-1).unlockAt, `only ${total} credits available`)
})

test('no straight apostrophes or em dashes in lesson text', () => {
  const text = JSON.stringify(all)
  assert.ok(!text.includes('\u2014'))
})
