// Prompt Engineering lessons as plain data. `answer` is the index of the right option; the page shuffles the order.
export const content = [
  {
    id: 'anatomy',
    title: 'Anatomy of a good prompt',
    xp: 50,
    sources: ['anthropic'],
    blocks: [
      {
        p: 'A prompt is the instruction you give an AI model. Clear prompts get better results because the model cannot see inside your head. It only has your words.',
      },
      { h: 'Five parts of a strong prompt' },
      {
        ul: [
          'Task: what you want done, as a clear verb (explain, compare, quiz me, outline).',
          'Context: who you are and what it is for, such as “I’m in 10th grade studying for a chemistry test.”',
          'Format: how the answer should look, such as a table, five bullets, or flashcards.',
          'Limits: length, reading level, or what to leave out.',
          'Check: ask for an example, the reasoning, or the parts it is unsure about.',
        ],
      },
      { h: 'Before and after' },
      {
        compare: [
          ['Weak', 'Tell me about photosynthesis.'],
          [
            'Stronger',
            'I’m in 9th grade biology. Explain photosynthesis in 5 bullet points with one everyday example, and tell me which part students misunderstand most.',
          ],
        ],
      },
      {
        p: 'The companies that build these models give the same basic advice: be clear and direct, give context, and say what the output should look like.',
      },
      { note: 'You will use these five parts again in the Prompt Lab at the end of this module.' },
    ],
    quiz: [
      {
        q: 'Which part of a prompt tells the model who the answer is for?',
        options: ['Task', 'Context', 'Format', 'Limits'],
        answer: 1,
        why: 'Context covers who you are and what the answer is for.',
      },
      {
        q: 'Which prompt is strongest?',
        options: [
          'Help with my essay',
          'Essay',
          'Give feedback on the thesis of my history essay in 3 bullet points, using a 10th grade rubric, and tell me what is weakest',
          'Write about history',
        ],
        answer: 2,
        why: 'It names the task, context, format and a limit.',
      },
      {
        q: 'Asking “list the parts you are unsure about” is an example of which part?',
        options: ['Task', 'Context', 'Format', 'Check'],
        answer: 3,
        why: 'It asks the model to help you check its answer.',
      },
    ],
  },
  {
    id: 'examples',
    title: 'Show it what you want',
    xp: 50,
    sources: ['brown', 'wei', 'anthropic'],
    blocks: [
      {
        p: 'Models follow patterns, so one of the best ways to steer them is to show a pattern. Putting a few worked examples inside your prompt is called few-shot prompting. Giving none is called zero-shot.',
      },
      { h: 'Example: flashcards in a set style' },
      {
        pre: 'Turn each fact into a flashcard in this style.\n\nFact: Mitochondria make most of a cell’s ATP.\nCard: Q: Which part of the cell makes most of its ATP? A: The mitochondria.\n\nNow do this one.\nFact: The nucleus holds the cell’s DNA.\nCard:',
      },
      { h: 'Ask it to show its steps' },
      {
        p: 'For math and logic, asking the model to work step by step can improve its answers. Researchers called this chain-of-thought prompting and found it helped on problems that need several reasoning steps.',
      },
      { note: 'Step-by-step text can still contain errors. Check the final answer yourself.' },
    ],
    quiz: [
      {
        q: 'Putting two or three solved examples in your prompt is called…',
        options: ['Zero-shot prompting', 'Few-shot prompting', 'Debugging', 'Tokenizing'],
        answer: 1,
        why: 'Few-shot means a few examples inside the prompt.',
      },
      {
        q: 'You want flashcards in a consistent style. What is the best move?',
        options: [
          'Ask for “good flashcards” and hope',
          'Write the prompt in all capital letters',
          'Show one finished card and ask for more in the same style',
          'Ask for the longest cards possible',
        ],
        answer: 2,
        why: 'One clear example shows the pattern better than a vague request.',
      },
      {
        q: 'A chatbot shows step-by-step work for a math problem. What should you still do?',
        options: [
          'Check the steps and final answer yourself',
          'Nothing, steps prove it is right',
          'Copy it into your homework',
          'Ask it to repeat the same steps',
        ],
        answer: 0,
        why: 'Showing steps can help, but the steps can contain mistakes.',
      },
    ],
  },
  {
    id: 'iterate',
    title: 'Iterate, then verify',
    xp: 50,
    sources: ['anthropic', 'ed'],
    blocks: [
      {
        p: 'Your first prompt is a draft. Treat the conversation like editing: read the answer, notice what is off, and say exactly what to change.',
      },
      { h: 'Useful follow-ups' },
      {
        ul: [
          'Too long: “Shorten this to 80 words.”',
          'Too advanced: “Explain it again for a 9th grader, with an analogy.”',
          'Too vague: “Give a specific example from US history.”',
          'Not sure it is right: “Which parts of this answer are you least sure of?”',
        ],
      },
      { h: 'Verify before you trust' },
      {
        p: 'A good workflow: get a draft answer, pull out the facts, dates and numbers, and check each one in your textbook, a teacher-approved site or a library database. If you cannot find support for a claim, do not use it. The U.S. Department of Education’s report on AI in education calls for keeping people in the loop, and this is what that looks like for a student.',
      },
      { h: 'Keep a record' },
      {
        p: 'Save the prompts that worked. Your teacher may ask how you used AI, and a short log (tool, prompt, what you changed) makes that easy.',
      },
    ],
    quiz: [
      {
        q: 'The answer is correct but far too advanced. What is the best follow-up?',
        options: [
          'Start a new chat with the same prompt',
          'Ask it to explain again for a 9th grader, with an analogy',
          'Ignore the answer',
          'Ask it to make the answer longer',
        ],
        answer: 1,
        why: 'Say exactly what to change: the reading level and the style.',
      },
      {
        q: 'What is the safest way to use a date a chatbot gave you in a paper?',
        options: [
          'Use it, since dates are easy',
          'Confirm it in your textbook or another reliable source first',
          'Ask the chatbot if it is sure and accept “yes”',
          'Round it to the nearest decade',
        ],
        answer: 1,
        why: 'A chatbot saying it is sure is not evidence. A reliable source is.',
      },
      {
        q: 'Why keep a short log of your prompts?',
        options: [
          'It makes the chatbot faster',
          'It is required by law',
          'To show how you used AI if asked, and to reuse what worked',
          'To hide that you used AI',
        ],
        answer: 2,
        why: 'A log supports honesty and saves you time.',
      },
    ],
  },
  {
    id: 'prompt-lab',
    title: 'Prompt Lab',
    xp: 80,
    sources: ['anthropic'],
    blocks: [
      {
        p: 'Time to practice. Write a prompt for the task in the lab below. The checker looks for the five parts from the first lesson. It does not call any AI service. It is a simple word-pattern checker, so treat the score as a guide, not a grade.',
      },
      { demo: 'promptlab' },
      { h: 'Study workflows worth trying' },
      {
        ul: [
          '“Quiz me on these notes, one question at a time, and wait for my answer.”',
          '“I got this problem wrong. Do not give the answer. Ask me questions that help me find my mistake.”',
          '“Here is my paragraph. Point out two weak spots, but do not rewrite it.”',
        ],
      },
      { p: 'Each one keeps you doing the thinking, which is how you actually get better.' },
    ],
    quiz: [
      {
        q: 'Which request keeps you doing the thinking?',
        options: [
          'Solve this problem and show only the answer',
          'Ask me questions that help me find my mistake in this problem',
          'Write my paragraph for me',
          'Summarize the chapter so I can skip it',
        ],
        answer: 1,
        why: 'It uses the AI as a coach, and you do the work.',
      },
      {
        q: 'Which prompt is most likely to get a useful study quiz?',
        options: [
          'Quiz me',
          'Make a quiz about school',
          'I’m studying cell biology. Ask me 5 multiple-choice questions on these notes, one at a time, and explain each answer after I reply.',
          'Give me all the answers',
        ],
        answer: 2,
        why: 'It names the task, context, format and limits.',
      },
      {
        q: 'The Prompt Lab gives your prompt 5 of 5. What does that tell you?',
        options: [
          'The AI’s answer will be correct',
          'Your prompt has all five parts, but you still need to check the answer',
          'Your teacher will approve it',
          'Nothing at all',
        ],
        answer: 1,
        why: 'A good prompt improves the odds. It never replaces checking.',
      },
    ],
  },
]
