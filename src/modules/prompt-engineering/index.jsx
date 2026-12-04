// To add a lesson: add one entry to `content` in content.js. Lessons, quizzes and credits are built from it.
import { lessonsFrom } from '../../lib/lessonKit'
import { content } from './content'
import PromptLab from './PromptLab'

const promptEngineering = {
  id: 'prompt-engineering',
  title: 'Prompt Engineering',
  blurb: 'Write prompts that get useful, accurate results from AI tools.',
  lessons: lessonsFrom('prompt-engineering', content, { promptlab: <PromptLab /> }),
}

export default promptEngineering
