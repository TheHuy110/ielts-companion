export const LINKS = {
  examinai: ['examinai', 'https://examinai.vcuong.com'],
  idp: ['IDP practice tests', 'https://ielts.idp.com/srilanka/prepare/ielts-academic-practice-test'],
};

export const SKILLS = {
  writing1: 'Writing Task 1',
  writing2: 'Writing Task 2',
  reading: 'Reading',
  listening: 'Listening',
  speaking: 'Speaking',
};

export const CRITERIA = {
  writing1: { task: 'Task Achievement', coherence: 'Coherence & Cohesion', lexical: 'Lexical Resource', grammar: 'Grammar' },
  writing2: { task: 'Task Response', coherence: 'Coherence & Cohesion', lexical: 'Lexical Resource', grammar: 'Grammar' },
  speaking: { fluency: 'Fluency & Coherence', lexical: 'Lexical Resource', grammar: 'Grammar', pronunciation: 'Pronunciation' },
};

// Index 0 = Sunday. Each task: [id, label, link key].
export const PLAN = [
  [['review', 'Rest, or review this week\'s mistakes']],
  [['w2', 'Writing Task 2 (40 min)'], ['w2-feedback', 'Get examinai feedback and log it', 'examinai']],
  [['reading', 'Reading practice', 'idp'], ['reading-log', 'Log score and mistake causes']],
  [['rewrite', 'Rewrite Monday\'s weakest paragraphs'], ['rewrite-check', 'Compare with the examinai feedback', 'examinai']],
  [['w1', 'Writing Task 1 (20 min)', 'examinai'], ['speaking', 'Speaking session', 'examinai']],
  [['listening', 'Listening practice', 'idp'], ['listening-log', 'Log score and mistake causes']],
  [['w2-timed', 'Writing Task 2, timed (40 min)'], ['w2-timed-feedback', 'Get examinai feedback and log it', 'examinai']],
];

const WRITING = {
  position: ['Position not consistent', 'Write your answer to the question in one line first. Check the introduction and conclusion both match it.'],
  memorised: ['Memorised phrases', 'Cut stock openers and endings. Start with a point about this question.'],
  agreement: ['Agreement or plurals', 'Spend 3 minutes at the end checking each verb with its subject and each uncountable noun.'],
  undeveloped: ['Idea not developed', 'After each point, say why it happens and give one result or example.'],
  partial: ['Question not fully answered', 'Highlight every part of the question and tick each one off in your plan.'],
  overview: ['Weak or missing overview', 'Task 1: add two sentences on the main trends or features, without detail figures.'],
  unclear: ['Unclear sentence', 'Split long sentences. One main idea each.'],
  repetition: ['Repeated words', 'Before writing, note two alternatives for the key words in the question.'],
  length: ['Under word count', 'Aim for 170+ in Task 1 and 270+ in Task 2.'],
  time: ['Ran out of time', 'Keep to 20 minutes for Task 1 and 40 for Task 2, including planning and checking.'],
  spelling: ['Spelling', 'Keep a list of words you misspell and retype it weekly.'],
};

export const MISTAKES = {
  writing1: WRITING,
  writing2: WRITING,
  reading: {
    notgiven: ['False / Not Given mix-up', 'False means the text contradicts it. Not Given means the text does not settle it.'],
    paraphrase: ['Missed a paraphrase', 'Note the pair (question wording and text wording) after each test.'],
    headings: ['Matching headings', 'Pick the main idea of the whole paragraph, not a repeated word.'],
    wordlimit: ['Broke the word limit', 'Circle the limit before answering.'],
    spelling: ['Spelling', 'Copy answers letter by letter from the text.'],
    time: ['Ran out of time', 'Cap each passage at 20 minutes. Skip and return.'],
  },
  listening: {
    distractor: ['Fell for a distractor', 'Wait for corrections such as "actually" or "no, sorry" before writing.'],
    plural: ['Singular or plural', 'Listen for the final s and check the grammar around the gap.'],
    lost: ['Lost my place', 'Read ahead and follow the next question too, so you can rejoin.'],
    numbers: ['Numbers, dates or names', 'Drill spelled names, phone numbers and dates.'],
    wordlimit: ['Broke the word limit', 'Circle the limit before the audio starts.'],
    spelling: ['Spelling', 'Keep a list of misspelled answers and retype it weekly.'],
  },
  speaking: {
    pauses: ['Long pauses', 'Use the Part 2 minute to note four keywords, then talk through them in order.'],
    short: ['Short answers', 'Answer, give a reason, then add an example.'],
    vocabulary: ['Limited vocabulary', 'Prepare topic words, not scripts.'],
    grammar: ['Grammar slips', 'Record yourself and correct two repeated errors at a time.'],
    repetition: ['Repeating words', 'Rephrase the idea instead of reusing the same adjective.'],
    pronunciation: ['Unclear pronunciation', 'Shadow short clips and copy stress and rhythm.'],
  },
};

export const CRITERION_TIPS = {
  task: 'Answer every part of the question and keep one clear position or overview.',
  coherence: 'Give each paragraph one job and link sentences by meaning, not only linking words.',
  lexical: 'Use precise topic words. Accuracy matters more than rare words.',
  grammar: 'Mix sentence types, then proofread for your repeated errors.',
  fluency: 'Keep talking with reasons and examples rather than restarting sentences.',
  pronunciation: 'Work on word stress and clear endings.',
};

// Writing sidebar. strategy and sample are titles in writing.js; the tests check they resolve.
const type = (id, task, label, strategy, sample) => ({ id, task, label, strategy, sample });
export const TYPES = [
  type('task1', 'writing1', 'Every Task 1', 'Every Task 1 (20 minutes)'),
  type('line', 'writing1', 'Line graph', 'Line graph', 'Line graph'),
  type('bar-table', 'writing1', 'Bar chart or table', 'Bar chart or table', 'Table'),
  type('pie', 'writing1', 'Pie charts', 'Pie charts'),
  type('process', 'writing1', 'Process diagram', 'Process diagram', 'Process diagram'),
  type('map', 'writing1', 'Map', 'Map', 'Map'),
  type('two-visuals', 'writing1', 'Two visuals', 'Two different visuals'),
  type('task2', 'writing2', 'Every Task 2', 'Every Task 2 (40 minutes)'),
  type('opinion', 'writing2', 'Opinion', 'Opinion (to what extent do you agree)', 'Opinion'),
  type('discuss', 'writing2', 'Discuss both views', 'Discuss both views and give your opinion', 'Discuss both views'),
  type('advantages', 'writing2', 'Advantages and disadvantages', 'Advantages and disadvantages'),
  type('problem', 'writing2', 'Problem and solution', 'Problem (or cause) and solution', 'Problem and solution'),
  type('two-part', 'writing2', 'Two-part question', 'Two-part question', 'Two-part question'),
];

// Sidebar for the other skills. 'all' shows everything; other pages show their own entries plus 'all'.
export const PARTS = {
  speaking: [['all', 'Every part'], ['part1', 'Part 1: Interview'], ['part2', 'Part 2: Long turn'], ['part3', 'Part 3: Discussion']],
  reading: [['all', 'Every passage'], ['tfng', 'True / False / Not Given'], ['headings', 'Matching headings'], ['matching', 'Matching information'], ['mcq', 'Multiple choice'], ['completion', 'Completion'], ['short-answer', 'Short answer']],
  listening: [['all', 'Every test'], ['form', 'Form and notes'], ['mcq', 'Multiple choice'], ['matching', 'Matching'], ['map', 'Map and plan'], ['completion', 'Sentence and summary']],
};

// Official practice site per skill.
export const PRACTICE = { speaking: 'examinai', reading: 'idp', listening: 'idp' };

// Where each Today task leads inside the site.
export const GOTO = {
  review: 'progress', w2: 'writing/task2', 'w2-feedback': 'writing/task2', reading: 'reading', 'reading-log': 'reading',
  rewrite: 'progress', 'rewrite-check': 'progress', w1: 'writing/task1', speaking: 'speaking',
  listening: 'listening', 'listening-log': 'listening', 'w2-timed': 'writing/task2', 'w2-timed-feedback': 'writing/task2',
};
