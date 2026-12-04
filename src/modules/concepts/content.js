// AI Fundamentals lessons as plain data. `answer` is the index of the right option; the page shuffles the order.
// Every lesson lists the SOURCES keys (src/sources.js) behind its facts.
export const content = [
  {
    id: 'what-is-ai',
    title: 'What counts as AI?',
    xp: 50,
    sources: ['russell'],
    blocks: [
      {
        p: 'Artificial intelligence (AI) is the field of building computer systems that do things we would normally say need intelligence: recognizing speech, translating languages, choosing a route, or writing a paragraph. Textbooks often describe an AI system as an agent that takes in information from its surroundings and acts to reach a goal.',
      },
      { h: 'AI, machine learning and deep learning' },
      {
        ul: [
          'Artificial intelligence is the big umbrella: any technique that lets a computer act intelligently, including hand-written rules.',
          'Machine learning (ML) is the part of AI where the computer learns patterns from examples instead of following rules a person typed in.',
          'Deep learning is a kind of machine learning that uses neural networks with many layers. Today’s chatbots and image generators are built this way.',
        ],
      },
      { h: 'Narrow AI is everywhere' },
      {
        p: 'Every AI system you use today is narrow: it is good at one kind of task. A spam filter cannot write an essay, and a chess engine cannot recognize faces. The movie idea of a machine that can do anything a person can is not what is in your phone.',
      },
      {
        note: 'Quick test: if a program only follows rules a person wrote, it is ordinary software. If it improved by studying examples, it is machine learning.',
      },
    ],
    quiz: [
      {
        q: 'A thermostat follows the rule “if the room is below 68°F, turn on the heat.” Which description fits best?',
        options: [
          'A fixed rule written by a person, not machine learning',
          'Machine learning, because it reacts to temperature',
          'Deep learning, because it uses a sensor',
          'General AI that thinks like a human',
        ],
        answer: 0,
        why: 'Nothing in it learned from examples. A person wrote the rule.',
      },
      {
        q: 'Which term is the broadest?',
        options: ['Deep learning', 'Machine learning', 'Artificial intelligence', 'Neural network'],
        answer: 2,
        why: 'AI is the umbrella. Machine learning is part of it, and deep learning is part of machine learning.',
      },
      {
        q: 'Why is a chess engine called narrow AI?',
        options: [
          'It is slow',
          'It is good at one kind of task and cannot do unrelated ones',
          'It uses no data',
          'It only works online',
        ],
        answer: 1,
        why: 'Narrow means built for one kind of job.',
      },
    ],
  },
  {
    id: 'learning-from-data',
    title: 'How machines learn from data',
    xp: 50,
    sources: ['russell'],
    blocks: [
      {
        p: 'A machine learning system is built in two stages. First it is trained: it studies many examples and adjusts itself to get better at a task. Then it is used: it takes a new input it has never seen and makes a prediction.',
      },
      { h: 'Three common ways to learn' },
      {
        ul: [
          'Supervised learning: the examples come with answers (labels). Show a model thousands of photos labeled “cat” or “dog” and it learns to label new photos.',
          'Unsupervised learning: no labels. The model looks for structure on its own, such as grouping songs that sound alike.',
          'Reinforcement learning: the system tries actions and gets rewards or penalties, like a game-playing program that improves by playing.',
        ],
      },
      { h: 'Why data quality matters' },
      {
        p: 'A model can only learn patterns that are in its training data. If the examples are few, messy, or leave out whole groups of people, its predictions will be worse for those cases. People say “garbage in, garbage out.”',
      },
      {
        note: 'A model should be tested on examples it did not study. Grading it on the practice questions it already saw proves little.',
      },
    ],
    quiz: [
      {
        q: 'A model is shown thousands of emails already marked “spam” or “not spam.” Which type of learning is this?',
        options: ['Supervised learning', 'Unsupervised learning', 'Reinforcement learning', 'None of these'],
        answer: 0,
        why: 'The examples come with labels, which is supervised learning.',
      },
      {
        q: 'A music app groups songs that sound alike without anyone labeling them. Which type of learning is this?',
        options: ['Supervised learning', 'Unsupervised learning', 'Reinforcement learning', 'None of these'],
        answer: 1,
        why: 'No labels are given, so the model finds the groups itself.',
      },
      {
        q: 'Why should a model be tested on examples it did not see in training?',
        options: [
          'To make training faster',
          'To save storage space',
          'To check it learned the pattern instead of memorizing the examples',
          'It is not necessary',
        ],
        answer: 2,
        why: 'New examples show whether the model can handle cases it has not met.',
      },
    ],
  },
  {
    id: 'language-models',
    title: 'How chatbots build sentences',
    xp: 60,
    sources: ['brown', 'vaswani'],
    blocks: [
      {
        p: 'Chatbots like the ones you may use for homework are built on large language models (LLMs). An LLM is trained on a huge amount of text. During training it practices one skill again and again: given the words so far, predict what comes next.',
      },
      { h: 'Tokens and probabilities' },
      {
        p: 'Text is split into small pieces called tokens, which can be whole words or parts of words. At each step the model scores many possible next tokens and picks one. Then it repeats with that token added. A full answer is built one token at a time.',
      },
      { h: 'Try it yourself' },
      {
        p: 'The demo below is a tiny version of the same idea. It reads the practice text, counts which word follows which, and builds a sentence from those counts. A real LLM is far larger and looks at much more than the last word, but it is still predicting what comes next.',
      },
      { demo: 'nextword' },
      { h: 'Why this matters for you' },
      {
        p: 'Predicting likely text is not the same as looking up true facts. A model can write a smooth, confident sentence about something it has little reliable pattern for. That is where many mistakes come from, and the next lesson covers them.',
      },
      {
        p: 'Modern LLMs use a design called the transformer, introduced in 2017, which lets the model weigh how every word in a passage relates to the others.',
      },
    ],
    quiz: [
      {
        q: 'What is the core task an LLM practices during training?',
        options: [
          'Looking up facts in an encyclopedia',
          'Predicting the next token given the text so far',
          'Translating every sentence into code',
          'Searching the web',
        ],
        answer: 1,
        why: 'Next-token prediction is the training task behind modern chatbots.',
      },
      {
        q: 'A token is best described as…',
        options: [
          'A password',
          'A type of image',
          'A score from 1 to 10',
          'A small piece of text, such as a word or part of a word',
        ],
        answer: 3,
        why: 'Models read and write text in tokens.',
      },
      {
        q: 'Why can a fluent answer still be wrong?',
        options: [
          'Fluent text is always correct',
          'The model is built to produce likely text, not to verify facts',
          'Chatbots never use data',
          'Wrong answers are just typos',
        ],
        answer: 1,
        why: 'Sounding right and being right are different things.',
      },
    ],
  },
  {
    id: 'limits',
    title: 'Where AI goes wrong',
    xp: 60,
    sources: ['ji', 'buolamwini', 'bender'],
    blocks: [
      { p: 'AI systems make mistakes in ways that can surprise you. Three to know about.' },
      { h: 'Hallucinations' },
      {
        p: 'A hallucination is output that sounds right but is false or made up, such as a book, quote or study that does not exist. Researchers have documented this in text-generating models, and it can happen even when the answer sounds sure of itself.',
      },
      { h: 'Bias' },
      {
        p: 'Models learn from data made by people, so they can pick up unfair patterns. One well-known study tested commercial systems that guess gender from face photos and found far more errors for darker-skinned women than for lighter-skinned men.',
      },
      { h: 'Fluent is not the same as understanding' },
      {
        p: 'Some researchers argue that language models mostly stitch together patterns from their training text without understanding what it means, and they warn people not to mistake smooth writing for real understanding.',
      },
      { note: 'The more important the answer, the more important it is to check it somewhere else.' },
    ],
    quiz: [
      {
        q: 'You ask a chatbot for sources and it lists a journal article you cannot find anywhere. What most likely happened?',
        options: [
          'It made up a reference (a hallucination)',
          'The library is down',
          'The article is too new',
          'You spelled the topic wrong',
        ],
        answer: 0,
        why: 'Invented references are a classic hallucination, so always confirm a source exists.',
      },
      {
        q: 'A study of commercial face-analysis systems found more errors for some groups than others. What does this show?',
        options: [
          'Face photos are always unreliable',
          'Bias only happens in older software',
          'Models can inherit unfair patterns from the data and design choices behind them',
          'Computers cannot make errors',
        ],
        answer: 2,
        why: 'Unequal data and testing can lead to unequal results.',
      },
      {
        q: 'Which habit best protects you from AI mistakes?',
        options: [
          'Trust answers that sound confident',
          'Check important claims against a reliable source',
          'Ask the same chatbot twice and use the average',
          'Never read the answers',
        ],
        answer: 1,
        why: 'Confidence is not evidence. A second, reliable source is.',
      },
    ],
  },
]
