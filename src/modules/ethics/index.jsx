// To add a lesson: add one entry to `content` in content.js. Lessons, quizzes and credits are built from it.
import { lessonsFrom } from '../../lib/lessonKit'
import { content } from './content'

const ethics = {
  id: 'ethics',
  title: 'Ethical AI',
  blurb: 'Academic integrity, bias, privacy, and knowing when AI should not do the work for you.',
  lessons: lessonsFrom('ethics', content, {}),
}

export default ethics
