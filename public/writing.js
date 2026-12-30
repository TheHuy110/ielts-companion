// Written by Claude. Sample data is invented. Models are study aids, not examiner-marked.
export const OFFICIAL = [
  ['Examiner-marked sample answers (British Council)', 'https://takeielts.britishcouncil.org/sites/default/files/academic-writing-sample-candidate-responses-and-examiner-comments.pdf'],
  ['Official band descriptors (IELTS)', 'https://ielts.org/cdn/ielts-downloadable-assets/ielts-guidance-and-support/ielts-guides/ielts-writing-band-descriptors.pdf'],
];

const s = (task, title, steps, tags) => ({ task, title, steps, tags });
const c = (task, title, how, tags) => ({ task, title, how, tags });

export const STRATEGIES = [
  s('writing1', 'Every Task 1 (20 minutes)', ['3 min: read the title, units and dates; pick 2-3 main features.', '15 min: introduction (paraphrase), overview, two body paragraphs.', '2 min: check numbers, tenses and plurals.'], ['time', 'overview']),
  s('writing1', 'Line graph', ['Overview: overall direction and the biggest or most unusual line.', 'Body: group lines that behave alike, or split the timeline at a turning point.', 'Report starts, ends, peaks and crossovers, not every year.'], ['overview', 'partial']),
  s('writing1', 'Bar chart or table', ['Overview: the largest, the smallest and the main pattern.', 'Body: group by size or category and compare within each group.', 'Without dates, do not use trend words such as "rose".'], ['overview', 'unclear']),
  s('writing1', 'Pie charts', ['Overview: dominant slices and the biggest change between charts.', 'Body: large shares first, then small ones.', 'Mix fractions and percentages ("just under a third").'], ['overview', 'repetition']),
  s('writing1', 'Process diagram', ['Overview: number of stages, start and end.', 'Body: split at a natural midpoint and follow the order.', 'Use the passive and sequencers ("after which", "at this point").'], ['overview', 'partial']),
  s('writing1', 'Map', ['Overview: the general change (more residential, more commercial and so on).', 'Body: go area by area (north, then south).', 'Use "was replaced by", "was extended", "remained".'], ['overview', 'unclear']),
  s('writing1', 'Two different visuals', ['Introduce both in one or two sentences.', 'Give one body paragraph to each.', 'Overview: one main point from each. Link them only where the data does.'], ['partial', 'overview']),
  s('writing2', 'Every Task 2 (40 minutes)', ['5 min: underline each part of the question, choose a position, plan two ideas.', '30 min: introduction, two body paragraphs, conclusion.', '5 min: check verbs, articles, plurals and repeated words.'], ['time', 'position']),
  s('writing2', 'Opinion (to what extent do you agree)', ['Introduction: paraphrase and state your view.', 'Body: two reasons for your view, or one concession then your stronger reason.', 'Conclusion: repeat the same view in new words.'], ['position', 'undeveloped']),
  s('writing2', 'Discuss both views and give your opinion', ['Introduction: both views plus your own.', 'Body 1: the other view. Body 2: the view you support, clearly as yours.', 'Conclusion: judge between them.'], ['partial', 'position']),
  s('writing2', 'Advantages and disadvantages', ['If asked whether one outweighs the other, answer that in the introduction.', 'Body: one paragraph per side; give the winning side more weight.', 'Conclusion: state the balance.'], ['partial', 'position']),
  s('writing2', 'Problem (or cause) and solution', ['Body 1: one or two problems or causes, explained.', 'Body 2: solutions that match them one to one, with who acts and how.', 'Conclusion: summarise the pairing.'], ['partial', 'undeveloped']),
  s('writing2', 'Two-part question', ['Answer each question directly in the introduction.', 'Give each question its own body paragraph.', 'Conclusion: one sentence per answer.'], ['partial', 'position']),
];

export const CHECKLIST = [
  c('both', 'Did I answer every part?', 'Point to the sentence that answers each part of the question.', ['partial']),
  c('writing1', 'Is there a clear overview without detailed figures?', 'It should make sense if read alone.', ['overview']),
  c('writing2', 'Is my position the same from start to end?', 'Compare the introduction with the conclusion.', ['position']),
  c('writing2', 'Does each body paragraph explain and illustrate its idea?', 'Look for a claim, a reason and an example or result.', ['undeveloped']),
  c('both', 'Is any sentence hard to follow?', 'Split sentences over about 30 words; make every "this" point to something.', ['unclear']),
  c('both', 'Am I over the minimum length?', 'At least 150 words for Task 1 and 250 for Task 2.', ['length']),
  c('both', 'Any memorised or copied phrases?', 'Cut openers that would fit any question.', ['memorised']),
  c('both', 'Any word used three times?', 'Use a pronoun, a summary noun or a synonym you are sure of.', ['repetition']),
  c('both', 'Do verbs, plurals and articles agree?', 'Check the head noun of long subjects; check a, an, the.', ['agreement']),
  c('both', 'Spelling?', 'Check the words you usually miss.', ['spelling']),
  c('both', 'Did I stop on time?', 'Note the minutes used; log "ran out of time" if over.', ['time']),
];

const m = (task, title, prompt, text, why, tags) => ({ task, title, prompt, text, why, tags });

export const SAMPLES = [
  m('writing1', 'Line graph', 'Weekly users (thousands) of three libraries, 2015 to 2025. Central: 40 (2015), 34 (2020), 30 (2025). East: 15, 22, 36. West: 20, 19, 21.', [
    'The line graph compares the number of people who used three libraries each week between 2015 and 2025.',
    'Overall, East library grew strongly and finished as the most popular of the three, while Central library steadily lost users. Numbers at West library changed very little.',
    'In 2015, Central library was clearly ahead, with 40,000 weekly users, double the figure for West and far above East, at 15,000. Over the following decade, however, its total fell to 34,000 in 2020 and then to 30,000 in 2025.',
    'East library followed the opposite pattern. Its figure rose to 22,000 in 2020, overtaking West, before climbing more sharply to 36,000 by the end of the period. This meant that it had also passed Central library. West library, by contrast, remained relatively stable, dipping slightly from 20,000 to 19,000 and then recovering to 21,000, which left it in last place in 2025. The gap between the most and least visited libraries in that year was 15,000 users.',
  ], 'The overview has no figures. Body paragraphs are grouped by pattern, and crossovers are reported.', ['overview', 'repetition']),
  m('writing1', 'Table', 'Average daily minutes spent on three activities by two age groups. Ages 18-30: screens 210, reading 20, exercise 45. Ages 60+: screens 150, reading 60, exercise 30.', [
    'The table shows how long, on average, people in two age groups spend each day using screens, reading and exercising.',
    'Overall, screens take up far more time than the other activities for both groups. Younger adults spend longer on screens and exercise, whereas older people devote more time to reading.',
    'Those aged 18 to 30 use screens for 210 minutes a day, which is an hour more than people aged 60 and over, whose figure is 150 minutes. The younger group also exercises more, at 45 minutes compared with 30.',
    'The position is reversed for reading. Older people read for an hour each day, three times as long as younger adults, who manage only 20 minutes. As a result, reading is the second most time-consuming activity for the older group but the least for the younger one, for whom exercise ranks second. Even so, the older group still spends two and a half times as long on screens as on reading.',
  ], 'No trend words, because there are no dates. Every comparison is checked against the data.', ['overview', 'unclear']),
  m('writing1', 'Process diagram', 'How honey is produced: bees collect nectar; take it to the hive; store it in comb cells; water evaporates; bees seal cells with wax; beekeeper removes frames; wax is cut off; frames spun; honey filtered; bottled.', [
    'The diagram illustrates how honey is made, from the collection of nectar to the finished product in bottles.',
    'Overall, there are ten stages in a linear process. The first five are carried out by bees inside and outside the hive, while the remaining five involve a beekeeper extracting and preparing the honey.',
    'To begin with, bees gather nectar from flowers and carry it back to the hive. There it is placed in the cells of the comb, where it is left so that some of its water can evaporate. Once this has happened, the bees close the cells with a layer of wax.',
    'At this point, human involvement starts. The frames holding the comb are removed from the hive, and the wax covering is cut away. The frames are then spun, which forces the honey out of the cells. After that, the liquid is filtered to remove any unwanted material, and finally it is poured into bottles, ready for use.',
  ], 'The overview counts the stages and names the turning point. The passive is used where the doer does not matter.', ['overview', 'partial']),
  m('writing1', 'Map', 'A village in 2000 and today. 2000: farmland to the north, a school in the centre, a small shop to the east, a river with no bridge to the south, woodland beyond the river. Today: houses on the farmland, school enlarged, shop replaced by a supermarket, a bridge built, woodland now a park.', [
    'The maps show how a village has changed between 2000 and the present day.',
    'Overall, the village has become considerably more developed, with new housing and larger facilities. The area south of the river is also now easier to reach and has been turned into a place for leisure.',
    'In 2000, the land in the north was used for farming. This has since disappeared and been replaced by houses. In the middle of the village, the school is still in the same place but has been extended, presumably to serve a larger number of pupils. As a result, it now covers a noticeably larger area than before. To the east, a small shop has been knocked down and a supermarket now stands on the site.',
    'The most noticeable change in the south concerns access. There was previously no way to cross the river on the map, whereas a bridge has now been built. Beyond it, the former woodland has been converted into a park. Residents can therefore walk from the centre of the village to this new green space.',
  ], 'Organised by area, north to south. Drop "presumably to serve..." if the map gives no reason: speculation can cost marks.', ['overview', 'unclear']),
  m('writing2', 'Opinion', 'Some people think public transport should be free. To what extent do you agree or disagree?', [
    'It is often argued that passengers should not have to pay to use buses and trains. Although free travel would bring real benefits, I largely disagree, because the money could improve the service in more useful ways.',
    'Supporters of free transport have a reasonable case. Fares take up a significant share of a low-paid worker\'s budget, and removing them would make it easier to reach jobs, colleges and clinics. Some drivers might also leave their cars at home, which would reduce traffic and pollution in busy city centres. These are worthwhile goals that any government should take seriously.',
    'However, I believe that quality matters more than price to most commuters. A free bus that arrives once an hour is of little use to someone who needs to be at work at eight o\'clock. If governments gave up all income from tickets, they would have to raise taxes or cut spending elsewhere, and new routes and extra vehicles might be postponed. Keeping modest fares, by contrast, provides funds that can be used to run services more often and later into the evening.',
    'There is also a fairer way to help those who struggle to pay. Instead of making travel free for everyone, including people with high salaries, authorities could offer large discounts to students, pensioners and families on low incomes. This would protect access for the groups who need it most while preserving much of the revenue.',
    'In conclusion, while free public transport is an attractive idea, I think it is generally the wrong priority. Targeted discounts combined with more frequent and reliable services would do more for both passengers and cities.',
  ], 'One view held throughout. The other side is acknowledged, then answered with reasons.', ['position', 'undeveloped']),
  m('writing2', 'Discuss both views', 'Some believe children should start a foreign language at primary school; others think secondary school is better. Discuss both views and give your opinion.', [
    'People disagree about the age at which pupils should begin learning another language. While there are sensible reasons for waiting until secondary school, I believe that an earlier start is preferable, provided it is well taught.',
    'Those who favour a later start point out that primary pupils are still mastering their own language and basic mathematics. Adding another subject could leave less time for these foundations. Teenagers are also able to understand grammar rules and organise their own study, so they may make faster progress in each lesson than a seven-year-old would. In addition, many primary schools lack staff who speak a second language confidently, and poor early teaching can create habits that are hard to correct. These are genuine concerns that education authorities should not ignore.',
    'On the other hand, I think the advantages of beginning young are greater. Young children are usually willing to sing, play and imitate sounds without worrying about mistakes, which helps them develop natural pronunciation and confidence. Starting early also provides several more years of contact with the language, so that pupils arrive at secondary school able to build on what they know instead of learning how to say hello. Just as importantly, they are more likely to see another language as a normal part of school life. The pressure on the timetable can be limited by holding short, frequent sessions based on stories and games.',
    'In conclusion, although older students can learn efficiently and schools face practical difficulties, I would introduce a foreign language at primary level. The key is to invest in capable teachers so that the extra years are actually useful.',
  ], 'Each view gets a full paragraph, and the writer\'s own side is clearly marked.', ['partial', 'position']),
  m('writing2', 'Problem and solution', 'Many young people in cities do not get enough physical exercise. What are the causes, and what can be done?', [
    'In many cities, children and young adults are far less active than they should be. This is mainly the result of crowded, unsafe surroundings and of daily routines built around screens, both of which can be addressed.',
    'One major cause is the design of urban areas. Where roads are busy and parks are scarce, parents are understandably reluctant to let children walk to school or play outside, so journeys are made by car or bus. A second factor is the way free time is spent. Phones and games offer instant entertainment at no physical effort, and pupils who study late into the evening often have little energy left for sport. Over time, sitting still becomes a habit that is difficult to break.',
    'The first problem calls for action by local authorities. Safe cycle lanes and crossings near schools would allow exercise to become part of an ordinary journey, while opening school playgrounds at weekends would provide space without the cost of buying new land. To tackle the second, schools could offer a wider range of activities, such as dance, climbing or martial arts, so that students who dislike competitive team games can still find something enjoyable. Parents can help by agreeing limits on evening screen use and by joining in, since children tend to copy the habits they see at home. None of these measures is likely to work alone, but together they make the active choice the easy one.',
    'In conclusion, inactivity among city youngsters stems largely from their environment and their routines. Safer streets, open facilities and more appealing activities would make movement a normal and pleasant part of the day.',
  ], 'Solutions are matched to the causes, each with who does what.', ['partial', 'undeveloped']),
  m('writing2', 'Two-part question', 'More people are choosing to work from home. Why is this? Is it a positive or negative development?', [
    'A growing number of employees now do their jobs from home. The main reasons are improved technology and the wish to avoid commuting, and I consider this a largely positive trend.',
    'The change has been made possible by fast internet connections and free or inexpensive video software, which allow many office tasks to be completed almost anywhere. Workers are also keen to take advantage of this. In large cities, travelling to and from an office can consume two hours a day, not to mention the cost of fuel or tickets. Employers, for their part, may be able to rent smaller premises if only some of their staff are present at any one time. This gives companies a financial reason to support the arrangement rather than resist it.',
    'In my view, the benefits outweigh the drawbacks. Time saved on travel can be spent sleeping, exercising or caring for family members, and people who need quiet often concentrate better away from a noisy office. It is true that remote staff can feel isolated, and new recruits may find it harder to learn from colleagues. There is also a risk that the working day stretches into the evening when the laptop is always within reach. These problems are serious, but they can be reduced by asking teams to meet in person on one or two days each week, which keeps most of the flexibility.',
    'In conclusion, better technology and tiring journeys explain why home working is spreading. As long as companies preserve some regular face-to-face contact, I believe it improves the lives of many employees.',
  ], 'Both questions are answered in the introduction and again in the conclusion.', ['partial', 'position']),
];

const t = (title, ideas, words, tags = ['undeveloped', 'repetition']) => ({ title, ideas, words, tags });

export const TOPICS = [
  t('Education', ['Exams give a common standard but reward cramming.', 'Online study widens access but needs self-discipline.', 'Practical skills improve job readiness; theory builds adaptability.'], ['academic performance', 'tuition fees', 'curriculum', 'rote learning', 'critical thinking', 'vocational training']),
  t('Environment', ['Taxes on pollution change behaviour but hit poorer households.', 'Individual habits help; regulation works at scale.', 'Public transport cuts emissions only if it is reliable.'], ['carbon emissions', 'renewable energy', 'single-use plastic', 'conserve resources', 'environmental damage', 'sustainable practices']),
  t('Technology', ['Automation raises output but removes routine jobs.', 'Screens connect distant people and reduce face-to-face time.', 'Older users risk exclusion when services go online.'], ['digital literacy', 'screen time', 'data privacy', 'automation', 'technological advances', 'keep pace with']),
  t('Health', ['Prevention is cheaper than treatment.', 'Sugar taxes can discourage consumption.', 'Workplaces and schools shape daily habits.'], ['sedentary lifestyle', 'balanced diet', 'public health', 'preventive care', 'life expectancy', 'obesity rates']),
  t('Work', ['Flexible hours help carers but blur work and rest.', 'Job security versus freedom to change careers.', 'Later retirement eases pension costs but may limit openings.'], ['job satisfaction', 'work-life balance', 'career prospects', 'labour market', 'remote working', 'make a living']),
  t('Cities', ['Jobs draw people in and push up housing costs.', 'Dense housing saves land but needs green space.', 'Investment in small towns can ease overcrowding.'], ['urban sprawl', 'affordable housing', 'traffic congestion', 'infrastructure', 'rural areas', 'standard of living']),
  t('Government spending', ['Arts funding protects culture; hospitals are more urgent.', 'Research pays off slowly but widely.', 'Targeted help costs less than universal benefits.'], ['allocate funds', 'taxpayers\' money', 'public services', 'a top priority', 'subsidise', 'long-term investment']),
  t('Crime and society', ['Education in prison can reduce reoffending.', 'Harsh sentences deter less if detection is unlikely.', 'Youth activities and jobs address causes.'], ['deterrent', 'rehabilitation', 'reoffend', 'law-abiding citizens', 'juvenile crime', 'custodial sentence']),
  t('Globalisation and culture', ['Trade lowers prices but can hurt local producers.', 'Tourism funds heritage and can damage it.', 'A shared language helps business while minority languages fade.'], ['cultural identity', 'multinational companies', 'heritage sites', 'mass tourism', 'local traditions', 'economic growth']),
  t('Media and advertising', ['Advertising informs but creates wants.', 'Rules on adverts aimed at children protect them.', 'Fast news spreads errors quickly.'], ['consumerism', 'target audience', 'misleading claims', 'peer pressure', 'reliable sources', 'public opinion']),
];
