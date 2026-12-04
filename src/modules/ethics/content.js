// Ethical AI lessons as plain data. `answer` is the index of the right option; the page shuffles the order.
export const content = [
  {
    id: 'integrity',
    title: 'Academic integrity and AI',
    xp: 50,
    sources: ['unesco', 'ed'],
    blocks: [
      {
        p: 'Academic integrity means doing your own work honestly and giving credit where it is due. AI does not change that. It adds a new question: which parts of this assignment are supposed to be mine?',
      },
      { h: 'Know the rules' },
      {
        ul: [
          'Read your school and class policy. Policies differ between teachers and assignments.',
          'If a rule is unclear, ask before you use AI, not after.',
          'Even where AI is allowed, you are responsible for every claim you hand in.',
        ],
      },
      { h: 'A simple test' },
      {
        p: 'Ask yourself: if my teacher watched me use this tool, would they say I did the learning? Using AI to understand a concept that you then explain in your own words is very different from pasting its answer in as your work.',
      },
      {
        p: 'Education organizations stress human responsibility. UNESCO’s guidance for schools says generative AI should protect human agency, and the U.S. Department of Education report emphasizes keeping humans in the loop.',
      },
      { note: 'Being honest about AI use is part of integrity. If you used it, say how.' },
    ],
    quiz: [
      {
        q: 'Your teacher has not said whether AI is allowed on an assignment. What should you do?',
        options: [
          'Use it, since nobody said no',
          'Use it and keep quiet',
          'Ask your teacher before using it',
          'Use a different chatbot',
        ],
        answer: 2,
        why: 'Asking first protects you and shows good faith.',
      },
      {
        q: 'Which use is most likely to build your own skill?',
        options: [
          'Pasting the assignment in and submitting the result',
          'Asking the chatbot to explain a step you are stuck on, then solving the problem yourself',
          'Having it write your conclusion',
          'Asking it to pick your answers on a quiz',
        ],
        answer: 1,
        why: 'You still do the thinking, and the tool just helps you get unstuck.',
      },
      {
        q: 'AI is allowed on an assignment. Who is responsible for mistakes in what you submit?',
        options: ['The chatbot', 'The company that made it', 'You are', 'Nobody'],
        answer: 2,
        why: 'Your name is on the work, so the claims are yours to check.',
      },
    ],
  },
  {
    id: 'privacy',
    title: 'Privacy: careful with what you type',
    xp: 50,
    sources: ['unesco', 'ed'],
    blocks: [
      {
        p: 'When you type into an AI tool, your words go to a company’s servers. Depending on the service and its settings, they may be stored and may be used to improve the tool. Read a tool’s privacy settings before sharing anything you would not want kept.',
      },
      { h: 'Do not share' },
      {
        ul: [
          'Full names, home address, phone number, or school account logins and passwords.',
          'Photos or messages that belong to other people.',
          'Anything marked private or confidential, such as an unreleased test.',
        ],
      },
      { h: 'Safer habits' },
      {
        ul: [
          'Use made-up details when you need an example (“a student named Sam”).',
          'Share the problem, not the person: paste the math question, not your whole grade report.',
          'Ask a parent or teacher before using a tool that asks for an account or your age.',
        ],
      },
      {
        p: 'UNESCO’s guidance calls for protecting users’ data privacy and suggests an age limit for independent conversations with these tools. The U.S. Department of Education report also lists student privacy as a challenge for AI in schools.',
      },
    ],
    quiz: [
      {
        q: 'Which is safest to paste into a chatbot?',
        options: [
          'Your home address and phone number',
          'A classmate’s private message',
          'The text of a public domain poem you are analyzing',
          'Your school login password',
        ],
        answer: 2,
        why: 'Public text carries no private data. The others expose real people.',
      },
      {
        q: 'You want help with a story about a classmate. What is the safer approach?',
        options: [
          'Use their full name so the story is accurate',
          'Use an invented name and leave out real details',
          'Paste their messages as context',
          'Include their address for realism',
        ],
        answer: 1,
        why: 'An invented example gets you the help without exposing anyone.',
      },
      {
        q: 'Why should you be careful with what you type into an AI tool?',
        options: [
          'It may be stored on a company’s servers',
          'Typing too much breaks the tool',
          'AI tools cannot read personal details',
          'There is no reason',
        ],
        answer: 0,
        why: 'Treat anything you type as something that could be kept.',
      },
    ],
  },
  {
    id: 'bias',
    title: 'Bias and fairness',
    xp: 50,
    sources: ['mehrabi', 'buolamwini', 'nist'],
    blocks: [
      {
        p: 'Bias in AI means a system works better for some people than for others, or produces unfair results. It usually comes from people and the choices they make, not from the machine deciding to be unfair.',
      },
      { h: 'Where bias comes from' },
      {
        ul: [
          'Data: if training data leaves out or misrepresents groups, the model learns a skewed picture.',
          'Labels: the people who label data bring their own assumptions.',
          'Design choices: what a system is built to optimize, and who tested it.',
        ],
      },
      { h: 'What you can do' },
      {
        p: 'Notice when an answer makes sweeping claims about a group. Ask for other viewpoints. Run the same prompt with different details and compare the answers. A confident tone is not evidence of fairness.',
      },
      {
        p: 'A well-known audit of commercial face-analysis software found error rates differed sharply by skin tone and gender. That is why researchers call for testing AI on varied groups before it is used.',
      },
      {
        note: 'The U.S. National Institute of Standards and Technology lists fair, with harmful bias managed, among the traits of trustworthy AI.',
      },
    ],
    quiz: [
      {
        q: 'Where can bias in an AI system come from?',
        options: [
          'Only from the computer hardware',
          'The data, the labels, and the design choices',
          'Only from the user’s typing',
          'Bias cannot happen in AI',
        ],
        answer: 1,
        why: 'Each stage of building a system involves human choices.',
      },
      {
        q: 'A chatbot describes one group of people with sweeping claims. What is the best response?',
        options: [
          'Accept it, since the tone was confident',
          'Treat it as a warning sign, ask for other perspectives and check sources',
          'Share it as fact',
          'Ask it to say the same thing louder',
        ],
        answer: 1,
        why: 'Sweeping claims about groups are a cue to slow down and check.',
      },
      {
        q: 'Why do researchers test AI on varied groups of people?',
        options: [
          'To find out whether it works fairly for everyone',
          'To make it run faster',
          'To collect names',
          'It is just a tradition',
        ],
        answer: 0,
        why: 'Testing across groups is how unequal results get caught.',
      },
    ],
  },
  {
    id: 'credit',
    title: 'Credit, copyright and honesty',
    xp: 60,
    sources: ['usco', 'unesco'],
    blocks: [
      { p: 'AI-assisted work raises two honesty questions: who gets credit, and who owns the result.' },
      { h: 'Give credit' },
      {
        p: 'If you use AI in schoolwork where it is allowed, say so. A short note works: the tool name, what you asked it for, and how you changed the result. Also cite the real sources you used. A chatbot is not a source, because it can be wrong and often cannot show where an idea came from.',
      },
      { h: 'Copyright basics' },
      {
        ul: [
          'In the United States, copyright protects works by human authors. The U.S. Copyright Office has said that material generated entirely by AI is not protected, and that typing prompts alone is not enough human control to count as authorship.',
          'Work that mixes your own writing, editing or arrangement with AI output can be protected for your human contribution, judged case by case.',
          'Copying someone else’s text or images without permission is still a problem, whether a person or an AI helped you find it.',
        ],
      },
      { h: 'Be honest about what AI did' },
      {
        p: 'Do not invent quotes, data or sources, and do not present AI output you have not checked as fact.',
      },
      { note: 'Credit the tool, cite the real source, and own what you hand in.' },
    ],
    quiz: [
      {
        q: 'You used an AI tool to brainstorm, and AI use is allowed. What is the honest approach?',
        options: [
          'Say nothing',
          'Add a short note naming the tool and how you used it',
          'Cite the chatbot as your source for facts',
          'Delete the chat so nobody can ask',
        ],
        answer: 1,
        why: 'A short disclosure keeps your work honest and easy to trust.',
      },
      {
        q: 'According to the U.S. Copyright Office, which statement is true?',
        options: [
          'Anything a chatbot writes is copyrighted by the person who typed the prompt',
          'Material generated entirely by AI is not protected by copyright',
          'AI output is always public property by law',
          'Prompts alone make you the author',
        ],
        answer: 1,
        why: 'Copyright requires human authorship, and prompts alone do not supply enough of it.',
      },
      {
        q: 'Is a chatbot a good source to cite for a fact in your paper?',
        options: [
          'Yes, if it sounds confident',
          'Yes, because it read many books',
          'No. Find and cite the original reliable source',
          'Only on weekends',
        ],
        answer: 2,
        why: 'Chatbots can be wrong and cannot reliably show where a fact came from.',
      },
    ],
  },
]
