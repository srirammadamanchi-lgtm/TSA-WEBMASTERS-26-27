// To add a lesson: add one entry to `content` in content.js. Lessons, quizzes and credits are built from it.
import { lessonsFrom } from '../../lib/lessonKit'
import { content } from './content'
import NextWordDemo from './NextWordDemo'

const concepts = {
  id: 'concepts',
  title: 'AI Fundamentals',
  blurb: 'What AI actually is, how machines learn from data, and what large language models do.',
  lessons: lessonsFrom('concepts', content, { nextword: <NextWordDemo /> }),
}

export default concepts
