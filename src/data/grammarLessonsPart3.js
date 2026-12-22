export const grammarLessonsPart3 = [
  {
    id: 13,
    category: 'tenses',
    title: 'Present Simple, Continuous & Stative Verbs',
    level: 'B2',
    summary: {
      en: 'Choose between permanent facts, temporary actions, changing situations, and stative vs. dynamic verb meanings.',
      ka: 'განასხვავე მუდმივი ფაქტები, დროებითი მოქმედებები, ცვალებადი სიტუაციები და მდგომარეობისა თუ მოქმედების ზმნები.',
    },
    intro: {
      en: 'The present tenses are not only about "now". They describe habits, facts, temporary situations, changing trends, and links between the past and the present. Choosing between Simple and Continuous depends on how you view the action.',
      ka: 'აწმყო დროები მხოლოდ „ახლას“ არ ეხება. ისინი აღწერს ჩვევებს, ფაქტებს, დროებით სიტუაციებსა და ცვალებად ტენდენციებს.',
    },
    howItWorks: [
      {
        rule: 'Present Simple',
        description: 'Permanent facts, habits, routines, timetables, headlines, and narration (do/does + base form).',
        example: 'Water boils at 100°C. / The train leaves at 7.45 tomorrow.',
      },
      {
        rule: 'Present Continuous',
        description: 'Actions happening now, temporary situations, changing trends, fixed arrangements, or annoyance with always/constantly.',
        example: "I'm staying with a friend until I find a flat. / House prices are rising faster than wages.",
      },
      {
        rule: 'Stative verbs',
        description: 'Verbs describing states (know, believe, want, prefer, belong, own, seem, depend) are not normally used in continuous forms.',
        example: 'I know the answer. (Not: I am knowing the answer.)',
      },
      {
        rule: 'Dual-meaning verbs',
        description: 'Verbs like think, have, see, taste, and be change meaning depending on whether they are Simple (state) or Continuous (action).',
        example: "The soup tastes salty. (quality) vs. The chef is tasting the soup. (action)",
      },
    ],
    examples: [
      {
        sentence: "She doesn't take sugar in her coffee.",
        note: 'Habit or personal preference uses Present Simple.',
      },
      {
        sentence: "We're meeting the architect on Friday.",
        note: 'Fixed personal arrangement in the near future uses Present Continuous.',
      },
      {
        sentence: "He's always leaving his dirty cups in the sink!",
        note: 'Always + Continuous expresses a repeated, annoying habit.',
      },
      {
        sentence: "I think it's a good idea. / I'm thinking about changing jobs.",
        note: 'Think = opinion (stative) vs. considering (dynamic).',
      },
      {
        sentence: 'He is rude. / He is being rude today.',
        note: 'Be = permanent character vs. temporary behaviour right now.',
      },
    ],
    inRealLife: [
      { context: 'Sports & headlines', sentence: 'Prime Minister resigns after vote of no confidence.' },
      { context: 'Workplace updates', sentence: "She usually takes the bus, but this week she's driving because of the strike." },
      { context: 'Social plans', sentence: "I'm seeing my doctor on Monday morning." },
    ],
    commonMistakes: [
      {
        wrong: 'I am knowing the answer.',
        correct: 'I know the answer.',
        why: 'Know is a stative verb and is not used in continuous tenses.',
      },
      {
        wrong: 'Why do you laugh at me? (happening right now)',
        correct: 'Why are you laughing at me?',
        why: 'Actions happening at the moment of speaking require the Present Continuous.',
      },
      {
        wrong: 'She works here since 2019.',
        correct: 'She has worked / has been working here since 2019.',
        why: 'States continuing from the past up to now require the Present Perfect, not Present Simple.',
      },
    ],
    moreNotes: [
      {
        title: 'More stative vs. dynamic pairs',
        text: "have: She has a house in Spain (possess) vs. She's having a shower (experience). see: I see what you mean (understand) vs. I'm seeing my doctor on Monday (meeting).",
      },
      {
        title: 'Present Simple for narration & schedules',
        text: "Use Present Simple for timetables ('The conference starts at 9.30'), instructions, jokes, and stories ('So this man walks into a bar and orders a drink...').",
      },
    ],
    practice: [
      {
        id: '13-1',
        type: 'input',
        prompt: 'Look at the sky! It ____ (get) darker.',
        answer: 'is getting',
        explanation: 'A changing or developing situation uses the Present Continuous.',
      },
      {
        id: '13-2',
        type: 'choice',
        prompt: 'The sauce ____ wonderful. What did you put in it?',
        options: ['tastes', 'is tasting', 'has tasted', 'tasted'],
        answer: 'tastes',
        explanation: 'Taste describing a quality is a stative verb (Present Simple).',
      },
      {
        id: '13-3',
        type: 'choice',
        prompt: 'She usually takes the bus, but this week she ____ because of the strike.',
        options: ['drives', 'is driving', 'has driven', 'drove'],
        answer: 'is driving',
        explanation: 'A temporary situation uses the Present Continuous.',
      },
      {
        id: '13-4',
        type: 'input',
        prompt: 'He ____ (always / leave) his dirty cups in the sink!',
        answer: 'is always leaving',
        explanation: 'Always + Present Continuous expresses annoyance about a repeated habit.',
      },
      {
        id: '13-5',
        type: 'choice',
        prompt: 'I ____ about changing jobs at the moment.',
        options: ['think', 'am thinking', 'thinks', 'thought'],
        answer: 'am thinking',
        explanation: 'Thinking about = considering (dynamic action).',
      },
    ],
  },
  {
    id: 14,
    category: 'tenses',
    title: 'Past Habits: Used To, Would & Be/Get Used To',
    level: 'B2',
    summary: {
      en: 'Talk accurately about past habits, discontinued states, and getting familiar with new routines.',
      ka: 'ზუსტად ისაუბრე წარსულ ჩვევებზე, მდგომარეობებზე და ახალ რუტინასთან შეგუებაზე.',
    },
    intro: {
      en: 'Learners often confuse "used to" (past habit) with "be used to" and "get used to" (familiarity). Understanding whether "to" is part of an infinitive or a preposition solves almost every mistake.',
      ka: 'მოსწავლეებს ხშირად ერევათ used to და be/get used to. მთავარია განვასხვავოთ ინფინიტივის „to“ და წინდებული „to“.',
    },
    howItWorks: [
      {
        rule: 'used to + infinitive',
        description: 'Past habits AND past states that are no longer true. Question/negative: Did you use to...? / didn’t use to...',
        example: 'We used to live in a village. / I used to be shy.',
      },
      {
        rule: 'would + infinitive',
        description: 'Repeated past actions only — NEVER used with past states (be, live, have, like).',
        example: 'Every summer we would visit my grandparents.',
      },
      {
        rule: 'be used to + -ing / noun',
        description: 'Already familiar with something now. Here, "to" is a preposition.',
        example: "I'm used to getting up early.",
      },
      {
        rule: 'get used to + -ing / noun',
        description: 'In the process of becoming familiar with something.',
        example: 'It took me a year to get used to driving on the left.',
      },
    ],
    examples: [
      {
        sentence: 'When I was a child, we used to / would spend every summer at the farm.',
        note: 'Both work for repeated past actions.',
      },
      {
        sentence: 'I used to have long hair when I was a student.',
        note: 'Only "used to" works here because "have" is a past state.',
      },
      {
        sentence: "I'm used to working at night now.",
        note: 'Preposition "to" must be followed by a gerund (-ing) or noun.',
      },
      {
        sentence: "Did you use to play tennis at school?",
        note: 'Drop the "-d" in questions and negatives with "did".',
      },
    ],
    inRealLife: [
      { context: 'Childhood memories', sentence: 'We used to ride our bikes until it got dark.' },
      { context: 'Moving abroad', sentence: "I still haven't got used to the cold winters here." },
      { context: 'Work routines', sentence: "She's used to dealing with tight deadlines." },
    ],
    commonMistakes: [
      {
        wrong: 'I am used to get up early.',
        correct: 'I am used to getting up early.',
        why: 'In "be used to", "to" is a preposition, so it takes -ing or a noun.',
      },
      {
        wrong: 'We used to living in a small village.',
        correct: 'We used to live in a small village.',
        why: 'For a past habit/state without be/get, use used to + base infinitive.',
      },
      {
        wrong: 'I would live in Lisbon when I was younger.',
        correct: 'I used to live in Lisbon when I was younger.',
        why: 'Do not use "would" for past states like live, be, or own.',
      },
    ],
    moreNotes: [
      {
        title: 'Quick test: action or state?',
        text: "If you can swap the verb with a past routine action (walk, visit, play), both 'used to' and 'would' work. If it describes a permanent state (be, know, live, have), use only 'used to'.",
      },
    ],
    practice: [
      {
        id: '14-1',
        type: 'choice',
        prompt: 'I ____ be very shy as a child, but now I love public speaking.',
        options: ['used to', 'would', 'am used to', 'got used to'],
        answer: 'used to',
        explanation: 'Be shy is a past state, so only "used to" is correct.',
      },
      {
        id: '14-2',
        type: 'input',
        prompt: 'It took me a year to get used to ____ (drive) on the left.',
        answer: 'driving',
        explanation: 'After "get used to", "to" is a preposition and takes the -ing form.',
      },
      {
        id: '14-3',
        type: 'choice',
        prompt: '____ you use to live near the sea?',
        options: ['Did', 'Do', 'Were', 'Have'],
        answer: 'Did',
        explanation: 'Questions with "used to" use Did + subject + use to.',
      },
      {
        id: '14-4',
        type: 'input',
        prompt: 'She is used to ____ (work) under pressure.',
        answer: 'working',
        explanation: '"be used to" requires a gerund (-ing) or noun.',
      },
    ],
  },
  {
    id: 15,
    category: 'modals',
    title: 'Modal Verbs: Obligation, Ability & Advice',
    level: 'B2',
    summary: {
      en: 'Use must, have to, mustn’t, don’t have to, should, had better, and could/managed to accurately.',
      ka: 'ზუსტად გამოიყენე must, have to, mustn’t, don’t have to, should, had better და could/managed to.',
    },
    intro: {
      en: 'Modal verbs add the speaker’s attitude: obligation, necessity, advice, ability, and permission. They have no -s in the third person and are followed by the bare infinitive (except ought to).',
      ka: 'მოდალური ზმნები გამოხატავს მოსაუბრის დამოკიდებულებას: ვალდებულებას, აუცილებლობას, რჩევას, შესაძლებლობასა და ნებართვას.',
    },
    howItWorks: [
      {
        rule: 'must vs. have to',
        description: 'must expresses the speaker’s authority or personal feeling; have to expresses external rules or laws.',
        example: 'I must call my mother tonight. / You have to wear a helmet on site.',
      },
      {
        rule: "mustn't vs. don't have to",
        description: "mustn't means it is forbidden; don't have to / needn't means it is not necessary.",
        example: "You mustn't park here. / You don't have to bring anything.",
      },
      {
        rule: 'should / ought to / had better',
        description: 'should and ought to give advice; had better is stronger and implies a warning about consequences.',
        example: "You should see a doctor. / You'd better hurry or we'll miss the train!",
      },
      {
        rule: 'could vs. managed to / was able to',
        description: 'Use could for general past ability or negative specific cases. For ONE specific past success, use managed to / was able to.',
        example: 'She could swim at four. / I managed to fix the car after three hours.',
      },
    ],
    examples: [
      {
        sentence: "You mustn't tell anyone about this.",
        note: 'Prohibition: it is forbidden to tell.',
      },
      {
        sentence: "You don't have to come, but you're welcome.",
        note: 'No obligation: it is optional.',
      },
      {
        sentence: "I couldn't open the door because it was jammed.",
        note: 'In negative sentences, "could" is fine for specific past situations.',
      },
      {
        sentence: 'May I come in? / Could I borrow your pen?',
        note: 'Polite requests and formal permission.',
      },
    ],
    inRealLife: [
      { context: 'Rules & signs', sentence: "Visitors mustn't smoke inside the building." },
      { context: 'Friendly warning', sentence: "You'd better take an umbrella — it looks like rain." },
      { context: 'Solving a problem', sentence: 'After an hour on the phone, I finally managed to get a refund.' },
    ],
    commonMistakes: [
      {
        wrong: 'I could fix the car after three hours of trying.',
        correct: 'I managed to / was able to fix the car after three hours.',
        why: 'For a single specific past success, use "managed to" or "was able to", not "could".',
      },
      {
        wrong: "You mustn't bring anything; we have plenty of food.",
        correct: "You don't have to / needn't bring anything.",
        why: "Mustn't means forbidden; don't have to means unnecessary.",
      },
      {
        wrong: 'You should to see a doctor.',
        correct: 'You should see a doctor.',
        why: 'Modal verbs take the bare infinitive without "to" (only "ought to" keeps "to").',
      },
    ],
    moreNotes: [
      {
        title: 'Had better negative form',
        text: "The negative of 'had better' is 'had better not' (e.g. You'd better not forget). It always refers to present or future consequences.",
      },
    ],
    practice: [
      {
        id: '15-1',
        type: 'choice',
        prompt: "You ____ park here. It's a tow-away zone.",
        options: ["mustn't", "don't have to", "needn't", "couldn't"],
        answer: "mustn't",
        explanation: 'Parking here is forbidden (prohibition).',
      },
      {
        id: '15-2',
        type: 'choice',
        prompt: "You ____ bring any food; we've already got plenty.",
        options: ["mustn't", "don't have to", 'had better not', "can't"],
        answer: "don't have to",
        explanation: 'There is no obligation / it is not necessary.',
      },
      {
        id: '15-3',
        type: 'choice',
        prompt: 'The exam was tough, but I ____ pass it.',
        options: ['could', 'managed to', 'must', 'should'],
        answer: 'managed to',
        explanation: 'One specific achievement in the past uses "managed to" or "was able to".',
      },
      {
        id: '15-4',
        type: 'input',
        prompt: "It's getting late. We ____ better call a taxi.",
        answer: 'had',
        explanation: '"had better" expresses strong advice / warning.',
      },
    ],
  },
  {
    id: 16,
    category: 'determiners',
    title: 'Articles, Determiners and Quantifiers',
    level: 'B2',
    summary: {
      en: 'Master a/an, the, zero article, geographic rules, uncountable nouns, and tricky quantifiers like few vs. a few.',
      ka: 'დაეუფლე a/an, the, ნულოვან არტიკლს, გეოგრაფიულ წესებს, უთვლად არსებით სახელებსა და რაოდენობის აღმნიშვნელ სიტყვებს.',
    },
    intro: {
      en: 'Articles and quantifiers show whether a noun is definite or indefinite, countable or uncountable, and how much or how many we mean. Small words have a big impact on accuracy.',
      ka: 'არტიკლები და რაოდენობის აღმნიშვნელი სიტყვები აჩვენებს, არსებითი სახელი განსაზღვრულია თუ განუსაზღვრელი, თვლადია თუ უთვლადი.',
    },
    howItWorks: [
      {
        rule: 'a / an',
        description: 'First mention, one of many, jobs, and categories.',
        example: "She's an engineer. / I saw a dog.",
      },
      {
        rule: 'the',
        description: 'Specific and known to both speakers, second mention, unique things, superlatives, ordinals, and adjective groups (the rich).',
        example: 'The sun rises in the east. / We visited the Netherlands.',
      },
      {
        rule: 'Zero article (–)',
        description: 'Plural and uncountable nouns in general, meals, languages, most countries, continents, single mountains, and lakes.',
        example: 'Life is not easy. / Mount Everest / Lake Garda',
      },
      {
        rule: 'few vs. a few / little vs. a little',
        description: 'few / little = almost none (negative feeling). a few / a little = some (positive feeling).',
        example: 'She has few friends, so she feels lonely. / I have a little time; let’s have coffee.',
      },
    ],
    examples: [
      {
        sentence: 'The Nile, the Alps, the United States, the Canary Islands.',
        note: 'Use "the" with rivers, mountain ranges, plural countries, and island groups.',
      },
      {
        sentence: "She's in hospital (as a patient). / My mother works at the hospital.",
        note: 'No article for the primary purpose of an institution; "the" for the building.',
      },
      {
        sentence: 'Neither of the two candidates was suitable.',
        note: 'Both / either / neither are for TWO things; "none of" is for three or more.',
      },
      {
        sentence: 'He gave me some good advice about the job.',
        note: 'Uncountable nouns (advice, information, news, furniture, luggage, progress) never take "a" or plural -s.',
      },
    ],
    inRealLife: [
      { context: 'Travel & geography', sentence: 'We visited the Netherlands and Lake Garda last year.' },
      { context: 'Everyday conversation', sentence: "There isn't any milk left; can you buy some?" },
      { context: 'News & reports', sentence: 'The whole city was without electricity for three hours.' },
    ],
    commonMistakes: [
      {
        wrong: 'He gave me a good advice.',
        correct: 'He gave me some good advice.',
        why: 'Advice is uncountable and cannot be used with "a/an".',
      },
      {
        wrong: 'None of the two options is ideal.',
        correct: 'Neither of the two options is ideal.',
        why: 'Use "neither" for two items and "none" for three or more.',
      },
      {
        wrong: 'The life is not always easy.',
        correct: 'Life is not always easy.',
        why: 'Use zero article when talking about uncountable nouns in general.',
      },
    ],
    moreNotes: [
      {
        title: 'All vs. the whole vs. every / each',
        text: "Use 'every' + singular noun (all members of a group), 'each' (individually), 'all' + plural/uncountable, and 'the whole' + singular ('the whole city' = all the city).",
      },
      {
        title: 'Countable vs. uncountable quantifiers',
        text: "Countable (plural): many, (a) few, fewer, a number of. Uncountable: much, (a) little, less, an amount of. Both: a lot of, plenty of, some, any, no, enough, most, all.",
      },
    ],
    practice: [
      {
        id: '16-1',
        type: 'choice',
        prompt: 'She has ____ friends, so she feels very lonely.',
        options: ['few', 'a few', 'little', 'a little'],
        answer: 'few',
        explanation: '"few" (without "a") means almost none, matching "feels lonely".',
      },
      {
        id: '16-2',
        type: 'choice',
        prompt: 'I have ____ time; let’s grab a quick coffee.',
        options: ['a little', 'little', 'a few', 'few'],
        answer: 'a little',
        explanation: '"time" is uncountable, and "a little" has a positive meaning ("some").',
      },
      {
        id: '16-3',
        type: 'choice',
        prompt: 'The ____ city was without electricity during the storm.',
        options: ['whole', 'all', 'every', 'each'],
        answer: 'whole',
        explanation: 'Use "the whole" + singular countable noun.',
      },
      {
        id: '16-4',
        type: 'choice',
        prompt: '____ of the two candidates had the right experience.',
        options: ['Neither', 'None', 'All', 'Every'],
        answer: 'Neither',
        explanation: 'Use "neither" when referring to two items.',
      },
      {
        id: '16-5',
        type: 'input',
        prompt: "There isn't ____ milk left; can you buy some?",
        answer: 'any',
        explanation: 'Use "any" in negative sentences with uncountable/plural nouns.',
      },
    ],
  },
  {
    id: 17,
    category: 'determiners',
    title: 'Comparatives, Superlatives & Comparison Structures',
    level: 'B2–C1',
    summary: {
      en: 'Go beyond "bigger than" with modifiers, double comparatives, proportional "the... the...", and like vs. as.',
      ka: 'გააღრმავე შედარებითი კონსტრუქციები მოდიფიკატორებით, ორმაგი შედარებებით, პროპორციული ფორმებით და like / as-ით.',
    },
    intro: {
      en: 'At upper-intermediate and advanced levels, comparison structures add precision, nuance, and style to your speaking and writing.',
      ka: 'მაღალ დონეზე შედარებითი კონსტრუქციები შენს მეტყველებასა და წერას სიზუსტესა და სტილს მატებს.',
    },
    howItWorks: [
      {
        rule: 'Modifying comparisons',
        description: 'Big difference: much, far, a lot, considerably, significantly. Small difference: a bit, slightly, a little, marginally.',
        example: 'This exam was far more difficult. / It is slightly cheaper.',
      },
      {
        rule: 'Superlative intensifiers',
        description: 'Use by far, easily, much, or (nearly) the to emphasise a superlative.',
        example: "It was by far the worst film I've seen this year.",
      },
      {
        rule: 'The + comparative, the + comparative',
        description: 'Shows two changes that depend on each other (proportional comparison).',
        example: "The earlier we leave, the less traffic we'll hit.",
      },
      {
        rule: 'as ... as & multipliers',
        description: 'Use twice / three times + as + adj/adv + as (NOT "twice more ... than").',
        example: "She isn't nearly as tall as her brother. / He is twice as old as me.",
      },
    ],
    examples: [
      {
        sentence: 'The weather is getting colder and colder.',
        note: 'Double comparatives show gradual change over time.',
      },
      {
        sentence: "It's one of the best restaurants in town.",
        note: 'Always use a plural noun after "one of the + superlative".',
      },
      {
        sentence: 'I have fewer books than you. / She earns as much as I do.',
        note: 'Use fewer with countable nouns and less with uncountable nouns.',
      },
      {
        sentence: 'He works like a slave. / He works as a manager.',
        note: '"like" = similar to; "as" = in the role or function of.',
      },
    ],
    inRealLife: [
      { context: 'Data & IELTS Writing', sentence: 'Energy prices are significantly higher than they were last year.' },
      { context: 'Everyday advice', sentence: 'The sooner we start, the sooner we finish.' },
      { context: 'Reviews', sentence: 'This is easily the most reliable laptop I have owned.' },
    ],
    commonMistakes: [
      {
        wrong: 'She is more taller than me.',
        correct: 'She is taller than me.',
        why: 'Never use "more" together with an -er comparative.',
      },
      {
        wrong: 'He earns twice more than I do.',
        correct: 'He earns twice as much as I do.',
        why: 'Multipliers (twice, three times) use the pattern "as ... as".',
      },
      {
        wrong: "It's one of the best restaurant in town.",
        correct: "It's one of the best restaurants in town.",
        why: '"one of the + superlative" must be followed by a plural noun.',
      },
      {
        wrong: 'My car is as fast than yours.',
        correct: 'My car is as fast as yours.',
        why: 'Always complete "as + adjective" with "as", never "than".',
      },
    ],
    moreNotes: [
      {
        title: 'Irregular comparatives',
        text: 'good → better → best; bad → worse → worst; far → farther/further → farthest/furthest.',
      },
    ],
    practice: [
      {
        id: '17-1',
        type: 'input',
        prompt: 'The ____ (early) we leave, the less traffic we will hit.',
        answer: 'earlier',
        explanation: 'Proportional structure: The + comparative, the + comparative.',
      },
      {
        id: '17-2',
        type: 'choice',
        prompt: 'He is twice ____ as me.',
        options: ['as old', 'more old', 'older', 'the oldest'],
        answer: 'as old',
        explanation: 'With multipliers like "twice", use "as + adjective + as".',
      },
      {
        id: '17-3',
        type: 'choice',
        prompt: 'This exam was ____ more difficult than I expected.',
        options: ['far', 'very', 'by far', 'too'],
        answer: 'far',
        explanation: 'Use "far", "much", or "considerably" to modify a comparative.',
      },
      {
        id: '17-4',
        type: 'input',
        prompt: 'It was by far ____ (bad) film I have seen this year.',
        answer: 'the worst',
        explanation: 'Superlative intensifier "by far" + "the worst".',
      },
    ],
  },
  {
    id: 18,
    category: 'emphasis',
    title: 'Inversion After Negative & Restrictive Adverbials',
    level: 'C1',
    summary: {
      en: 'Add formal, dramatic emphasis by inverting auxiliary and subject after Never, Rarely, Not only, No sooner, and Only.',
      ka: 'შემატე ფორმალური და შთამბეჭდავი აქცენტი დამხმარე ზმნისა და ქვემდებარის ინვერსიით.',
    },
    intro: {
      en: 'In advanced written and spoken English, starting a sentence with a negative or restrictive adverbial flips the subject and auxiliary verb into question word order.',
      ka: 'მაღალი დონის ინგლისურში უარყოფითი ან შემზღუდველი ზმნიზედით დაწყებულ წინადადებაში დამხმარე ზმნა ქვემდებარის წინ დგება.',
    },
    howItWorks: [
      {
        rule: 'Frequency negatives',
        description: 'Never, Rarely, Seldom, Little + auxiliary + subject. Add do/does/did if there is no auxiliary.',
        example: 'Never have I seen such a mess. / Rarely do we get a day off.',
      },
      {
        rule: 'Not only ... but also',
        description: 'Inversion happens in the FIRST clause only.',
        example: 'Not only did he lie, but he also stole money.',
      },
      {
        rule: 'No sooner ... than / Hardly ... when',
        description: 'Pair "No sooner" with "than", and "Hardly / Barely / Scarcely" with "when".',
        example: 'No sooner had we sat down than the lights went out.',
      },
      {
        rule: 'Only + adverbial / Not until',
        description: 'The inversion occurs in the main clause, not inside the adverbial phrase itself.',
        example: 'Only if you have a pass can you enter. / Not until I got home did I realise I had lost my keys.',
      },
    ],
    examples: [
      {
        sentence: 'Hardly had she left when the phone rang.',
        note: 'Hardly pairs with "when" and uses Past Perfect inversion.',
      },
      {
        sentence: 'Under no circumstances should you open this door.',
        note: 'Strong formal prohibition using "Under no circumstances / On no account".',
      },
      {
        sentence: 'So tired was she that she fell asleep standing up.',
        note: 'So + adjective ... that triggers inversion for dramatic effect.',
      },
      {
        sentence: 'Only after midnight did the noise stop.',
        note: 'Invert the main clause ("did the noise stop") after the "Only" phrase.',
      },
    ],
    inRealLife: [
      { context: 'Formal rules', sentence: 'At no time may passengers leave their luggage unattended.' },
      { context: 'Storytelling', sentence: 'Little did we know how much our lives were about to change.' },
      { context: 'Speeches & essays', sentence: 'Not only does this policy reduce emissions, but it also saves money.' },
    ],
    commonMistakes: [
      {
        wrong: 'No sooner had we sat down when the lights went out.',
        correct: 'No sooner had we sat down than the lights went out.',
        why: 'Use "than" after "No sooner", and "when" after "Hardly/Barely/Scarcely".',
      },
      {
        wrong: 'Not only did he lie, but also did he steal.',
        correct: 'Not only did he lie, but he also stole.',
        why: 'In "Not only ... but also", only the first clause is inverted.',
      },
      {
        wrong: 'Rarely I eat out these days.',
        correct: 'Rarely do I eat out these days.',
        why: 'When there is no auxiliary, insert do / does / did for inversion.',
      },
    ],
    moreNotes: [
      {
        title: 'Negative / restrictive triggers list',
        text: 'Never, Rarely, Seldom, Little, Hardly, Barely, Scarcely, No sooner, Not only, Only if/when/after/then, Not until, Under no circumstances, On no account, At no time.',
      },
    ],
    practice: [
      {
        id: '18-1',
        type: 'choice',
        prompt: 'No sooner had we sat down ____ the lights went out.',
        options: ['than', 'when', 'then', 'while'],
        answer: 'than',
        explanation: '"No sooner" always pairs with "than".',
      },
      {
        id: '18-2',
        type: 'input',
        prompt: 'Never ____ (I / see) such a mess in my life.',
        answer: 'have I seen',
        explanation: 'Invert auxiliary and subject after "Never".',
      },
      {
        id: '18-3',
        type: 'choice',
        prompt: 'Rarely ____ a day off during the busy season.',
        options: ['do we get', 'we get', 'we do get', 'get we'],
        answer: 'do we get',
        explanation: 'Use "do" + subject + base verb when there is no auxiliary.',
      },
      {
        id: '18-4',
        type: 'choice',
        prompt: 'Only if you have a pass ____ enter the building.',
        options: ['can you', 'you can', 'you will', 'must you'],
        answer: 'can you',
        explanation: 'Invert the main clause after "Only if ...".',
      },
    ],
  },
];
