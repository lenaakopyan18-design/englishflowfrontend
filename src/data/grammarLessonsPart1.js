export const grammarLessonsPart1 = [
  {
    id: 1,
    title: 'Narrative Tenses: Telling a Story Clearly',
    level: 'B2',
    summary: {
      en: 'Choose the right past tense to show what happened, what was in progress and what had already happened.',
      ka: 'აირჩიე სწორი წარსული დრო, რათა აჩვენო რა მოხდა, რა იყო პროცესში და რა მოხდა უფრო ადრე.',
    },
    intro: {
      en: 'Good storytelling needs more than the past simple. Each tense tells the listener where an event sits in time.',
      ka: 'კარგი თხრობისთვის მხოლოდ Past Simple საკმარისი არ არის. თითოეული დრო მსმენელს აჩვენებს, სად მდებარეობს მოვლენა დროში.',
    },
    howItWorks: [
      {
        rule: 'Past simple',
        description: 'Main events in order',
        example: 'She opened the door and walked in.',
      },
      {
        rule: 'Past continuous',
        description: 'Background action, or an action interrupted by another',
        example: 'It was raining when we left.',
      },
      {
        rule: 'Past perfect',
        description: 'An action before another moment in the past',
        example: 'By the time I arrived, the film had started.',
      },
      {
        rule: 'Past perfect continuous',
        description: 'A longer activity before a past moment, often with a visible result',
        example: 'She was tired because she had been working all night.',
      },
    ],
    examples: [
      {
        sentence: 'We were walking home when we heard a loud noise.',
        note: 'Background action (continuous) interrupted by a short event (simple).',
      },
      {
        sentence: 'He had already left when I called.',
        note: 'Leaving happened first, calling second.',
      },
      {
        sentence: 'I had been waiting for an hour before the bus finally came.',
        note: 'The waiting lasted a long time and ended at a past moment.',
      },
      {
        sentence: 'When she got home, she made some tea and sat down.',
        note: 'A sequence of finished actions uses the past simple.',
      },
      {
        sentence: 'The streets were empty. Everyone had gone home.',
        note: 'The past perfect explains why the scene looked as it did.',
      },
    ],
    inRealLife: [
      { context: 'Telling a story to friends', sentence: 'I was just leaving the office when my boss called.' },
      { context: 'Explaining a delay', sentence: "I'm sorry I'm late. I'd been waiting for a train that never came." },
      { context: "Job interview: 'Tell me about a time when…'", sentence: 'We had been losing customers for months, so I suggested a new approach.' },
    ],
    commonMistakes: [
      {
        wrong: 'When I arrived, the film already started.',
        correct: 'When I arrived, the film had already started.',
        why: 'The film started before I arrived, so use the past perfect.',
      },
      {
        wrong: 'I was seeing an accident while I was walking home.',
        correct: 'I saw an accident while I was walking home.',
        why: 'A short, finished event uses the past simple.',
      },
      {
        wrong: 'We had lunch and then we had gone to the museum.',
        correct: 'We had lunch and then went to the museum.',
        why: 'Do not use the past perfect for events told in order.',
      },
    ],
    moreNotes: [
      {
        title: 'Do you always need the past perfect?',
        text: "If the order is clear from words like before, after or when, the past simple is fine: 'After she left, I called him.' Use the past perfect when the order might not be clear, or to explain a reason.",
      },
      {
        title: 'State verbs',
        text: "Verbs such as know, believe and want are rarely used in continuous forms: 'I knew the answer', not 'I was knowing the answer'.",
      },
    ],
    practice: [
      {
        id: '1-1',
        type: 'choice',
        prompt: 'When we got to the station, the train ____.',
        options: ['left', 'had left', 'was leaving', 'has left'],
        answer: 'had left',
        explanation: 'The train left before we arrived.',
      },
      {
        id: '1-2',
        type: 'input',
        prompt: 'I ____ (walk) home when it started to rain.',
        answer: 'was walking',
        explanation: 'An action in progress was interrupted by a short event.',
      },
      {
        id: '1-3',
        type: 'input',
        prompt: 'She was exhausted because she ____ (work) since six in the morning.',
        answer: 'had been working',
        explanation: 'A long activity before a past moment, with a visible result.',
      },
      {
        id: '1-4',
        type: 'choice',
        prompt: 'By the time we arrived, they ____ all the food.',
        options: ['ate', 'had eaten', 'were eating', 'have eaten'],
        answer: 'had eaten',
        explanation: 'The eating happened before we arrived.',
      },
      {
        id: '1-5',
        type: 'input',
        prompt: 'I felt nervous because I ____ (never / fly) before.',
        answer: 'had never flown',
        explanation: 'Earlier experience before a past feeling.',
      },
    ],
  },
  {
    id: 2,
    title: 'Present Perfect: Simple vs Continuous',
    level: 'B2',
    summary: {
      en: 'Show whether you focus on a result or on an activity, and talk about time up to now.',
      ka: 'აჩვენე, აქცენტს შედეგზე აკეთებ თუ პროცესზე, და ისაუბრე აწმყომდე არსებულ დროზე.',
    },
    intro: {
      en: 'Both forms connect the past with the present. The simple form stresses a result or amount; the continuous stresses the activity and its duration.',
      ka: 'ორივე ფორმა წარსულს აწმყოსთან აკავშირებს. Simple ხაზს უსვამს შედეგს ან რაოდენობას, ხოლო Continuous — პროცესსა და ხანგრძლივობას.',
    },
    howItWorks: [
      {
        rule: 'Present perfect simple',
        description: 'Result, amount, experience',
        example: "I've written three emails.",
      },
      {
        rule: 'Present perfect continuous',
        description: 'Activity in progress or just stopped; duration',
        example: "I've been writing emails all morning.",
      },
      {
        rule: 'State verbs (know, be, have, like)',
        description: 'Use the simple form only',
        example: "I've known her for years.",
      },
      {
        rule: 'for / since',
        description: 'for + period; since + starting point',
        example: "I've lived here for five years / since 2021.",
      },
    ],
    examples: [
      { sentence: "I've been learning Spanish for two years.", note: 'Focus on the continuing activity.' },
      { sentence: "I've learned about 500 words so far.", note: 'Focus on the amount completed.' },
      { sentence: 'Your hands are dirty. What have you been doing?', note: 'Visible result of a recent activity.' },
      { sentence: "She's lived in three different countries.", note: 'Life experience; the time is not stated.' },
      { sentence: "It's been raining all day.", note: 'Activity still continuing or just stopped.' },
    ],
    inRealLife: [
      { context: 'Small talk', sentence: 'What have you been up to lately?' },
      { context: 'Work update', sentence: "I've finished the report, but I've been struggling with the data." },
      { context: 'Explaining tiredness', sentence: "Sorry, I've been working since six this morning." },
    ],
    commonMistakes: [
      {
        wrong: "I'm living here since 2020.",
        correct: "I've been living here since 2020.",
        why: "Use present perfect with 'since' for a situation that began in the past and continues.",
      },
      {
        wrong: "I've been knowing her for years.",
        correct: "I've known her for years.",
        why: "'Know' is a state verb, so it has no continuous form.",
      },
      {
        wrong: "I've lost my keys yesterday.",
        correct: 'I lost my keys yesterday.',
        why: 'A finished time (yesterday) needs the past simple.',
      },
    ],
    moreNotes: [
      {
        title: 'Just, already, yet',
        text: "Just and already go before the main verb: 'I've just finished.' Yet is used in questions and negatives at the end: 'Have you finished yet?'",
      },
      {
        title: 'Present perfect or past simple?',
        text: 'If the time period is finished (yesterday, last week, in 2019), use the past simple. If it is unfinished (today, this week, so far), the present perfect is possible.',
      },
    ],
    practice: [
      {
        id: '2-1',
        type: 'choice',
        prompt: 'My eyes hurt because I ____ at the screen all day.',
        options: ['have looked', 'have been looking', 'looked', 'am looking'],
        answer: 'have been looking',
        explanation: 'The activity lasted a long time and caused a present result.',
      },
      {
        id: '2-2',
        type: 'input',
        prompt: 'I ____ (write) three reports so far today.',
        answer: 'have written',
        explanation: 'A completed amount is counted, so use the simple form.',
      },
      {
        id: '2-3',
        type: 'input',
        prompt: 'She ____ (know) him since school.',
        answer: 'has known',
        explanation: "'Know' is a state verb, so no continuous form is used.",
      },
      {
        id: '2-4',
        type: 'choice',
        prompt: 'I ____ this place for years.',
        options: ['have been knowing', 'have known', 'know', 'am knowing'],
        answer: 'have known',
        explanation: "State verb + 'for years' needs the present perfect simple.",
      },
      {
        id: '2-5',
        type: 'input',
        prompt: "We ____ (wait) for an hour, and the bus still hasn't come.",
        answer: 'have been waiting',
        explanation: 'The waiting is continuing and the duration matters.',
      },
    ],
  },
  {
    id: 3,
    title: 'Future Forms: Will, Going To and More',
    level: 'B2',
    summary: {
      en: 'Choose the best way to talk about plans, predictions, arrangements and future results.',
      ka: 'აირჩიე საუკეთესო ფორმა გეგმებზე, პროგნოზებზე, შეთანხმებებსა და მომავალ შედეგებზე სასაუბროდ.',
    },
    intro: {
      en: 'English has several future forms. The choice depends on whether you are deciding now, following a plan, or describing something in progress or completed.',
      ka: 'ინგლისურში მომავალი დროის რამდენიმე ფორმა არსებობს. არჩევანი დამოკიდებულია იმაზე, ახლა იღებ გადაწყვეტილებას, გეგმას მიჰყვები თუ პროცესს აღწერ.',
    },
    howItWorks: [
      { rule: 'will + verb', description: 'Decision at the moment of speaking, promise, opinion-based prediction', example: "I'll help you with that." },
      { rule: 'be going to', description: 'Plan or intention; prediction based on evidence', example: "Look at those clouds. It's going to rain." },
      { rule: 'Present continuous', description: 'Personal arrangement', example: "We're meeting the client at 3 p.m." },
      { rule: 'Present simple', description: 'Timetables and schedules', example: 'The train leaves at 7.45.' },
      { rule: 'Future continuous', description: 'In progress at a future time', example: "This time tomorrow, I'll be flying to Tbilisi." },
      { rule: 'Future perfect', description: 'Completed before a future time', example: 'By June, she will have finished her degree.' },
    ],
    examples: [
      { sentence: 'I think the economy will recover next year.', note: 'Opinion-based prediction.' },
      { sentence: "I've decided. I'm going to change my job.", note: 'Plan already made.' },
      { sentence: "I'm seeing the dentist on Thursday.", note: 'Fixed arrangement.' },
      { sentence: "Don't call at eight. I'll be having dinner.", note: 'Action in progress at a future time.' },
      { sentence: "By the end of the year, I'll have saved enough money.", note: 'Completed before a future point.' },
    ],
    inRealLife: [
      { context: 'Making an offer', sentence: "Don't worry, I'll carry that for you." },
      { context: 'Arranging a meeting', sentence: "I'm meeting Anna at ten, so I can't join the call." },
      { context: 'Announcing plans at work', sentence: "We're going to launch the new app in March." },
    ],
    commonMistakes: [
      {
        wrong: 'I will meet my friend tomorrow at six.',
        correct: "I'm meeting my friend tomorrow at six.",
        why: 'Use the present continuous for fixed arrangements.',
      },
      {
        wrong: "If it will rain tomorrow, we'll stay at home.",
        correct: "If it rains tomorrow, we'll stay at home.",
        why: 'After if, when, as soon as and before, use the present simple for the future.',
      },
      {
        wrong: 'By next year I will work here for ten years.',
        correct: 'By next year I will have worked here for ten years.',
        why: "'By' + a future time often needs the future perfect.",
      },
    ],
    moreNotes: [
      {
        title: 'Be about to and be due to',
        text: "'The film is about to start' means very soon. 'The train is due to arrive at six' means it is scheduled to.",
      },
      {
        title: 'Was going to',
        text: "Use 'was going to' for a plan that did not happen: 'I was going to call you, but I forgot.'",
      },
    ],
    practice: [
      {
        id: '3-1',
        type: 'choice',
        prompt: 'Look at those clouds. It ____ rain.',
        options: ['will', 'is going to', 'is raining', 'rains'],
        answer: 'is going to',
        explanation: "There is evidence now, so use 'going to'.",
      },
      {
        id: '3-2',
        type: 'choice',
        prompt: "A: There's no milk. B: Oh, I ____ get some.",
        options: ['will', 'am going to', 'am getting', 'get'],
        answer: 'will',
        explanation: "A spontaneous decision uses 'will'.",
      },
      {
        id: '3-3',
        type: 'input',
        prompt: 'This time tomorrow, I ____ (fly) to Tbilisi.',
        answer: 'will be flying',
        explanation: 'An action in progress at a future time.',
      },
      {
        id: '3-4',
        type: 'input',
        prompt: 'By June, she ____ (finish) her degree.',
        answer: 'will have finished',
        explanation: 'The action will be completed before June.',
      },
      {
        id: '3-5',
        type: 'choice',
        prompt: 'The train ____ at 7.45 tomorrow.',
        options: ['leaves', 'is going to leave', 'has left', 'left'],
        answer: 'leaves',
        explanation: 'Timetables use the present simple.',
      },
    ],
  },
  {
    id: 4,
    title: 'Conditionals: Real, Unreal and Mixed',
    level: 'B2–C1',
    summary: {
      en: 'Talk about real possibilities, imaginary situations and regrets accurately.',
      ka: 'ისაუბრე რეალურ შესაძლებლობებზე, წარმოსახვით სიტუაციებსა და სინანულზე ზუსტად.',
    },
    intro: {
      en: 'Conditionals show how likely something is. The verb form moves one step back in time as the situation becomes less real.',
      ka: 'პირობითი წინადადებები აჩვენებს, რამდენად რეალურია მოვლენა. რაც უფრო არარეალურია სიტუაცია, ზმნის ფორმა მით უფრო უკან იწევს დროში.',
    },
    howItWorks: [
      { rule: 'Zero: if + present, present', description: 'General truths', example: 'If you heat ice, it melts.' },
      { rule: 'First: if + present, will', description: 'Real or likely future', example: "If it rains, we'll cancel the picnic." },
      { rule: 'Second: if + past, would', description: 'Unreal or unlikely present/future', example: "If I had more time, I'd learn Italian." },
      { rule: 'Third: if + past perfect, would have', description: 'Unreal past', example: "If she had left earlier, she wouldn't have missed the train." },
      { rule: 'Mixed', description: 'Past cause, present result (or the reverse)', example: 'If I had studied medicine, I would be a doctor now.' },
    ],
    examples: [
      { sentence: 'If you mix red and blue, you get purple.', note: 'Zero conditional.' },
      { sentence: "If I were you, I'd talk to her directly.", note: "Giving advice; 'were' is standard in formal English." },
      { sentence: 'If we had booked earlier, we would have got better seats.', note: 'Regret about the past.' },
      { sentence: "As long as you finish by Friday, it doesn't matter when you start.", note: "'As long as' means 'only if'." },
      { sentence: "Take an umbrella. Otherwise, you'll get wet.", note: "'Otherwise' replaces 'if not'." },
    ],
    inRealLife: [
      { context: 'Polite request', sentence: "If you could send the file today, I'd be very grateful." },
      { context: 'Negotiating', sentence: 'If you offered a longer contract, we would consider a lower price.' },
      { context: 'Expressing regret', sentence: "If I'd known about the delay, I would have taken a different route." },
    ],
    commonMistakes: [
      {
        wrong: 'If I would have time, I would help.',
        correct: 'If I had time, I would help.',
        why: "Do not use 'would' in the if-clause.",
      },
      {
        wrong: 'If she would have known, she would have told you.',
        correct: 'If she had known, she would have told you.',
        why: 'Third conditional uses the past perfect in the if-clause.',
      },
      {
        wrong: "Unless you don't hurry, we'll be late.",
        correct: "Unless you hurry, we'll be late.",
        why: "'Unless' already means 'if not'.",
      },
    ],
    moreNotes: [
      {
        title: 'Inverted conditionals (formal)',
        text: "Drop 'if' and invert: 'Had I known, I would have called.' 'Were she here, she would help.' 'Should you need help, please call me.'",
      },
      {
        title: 'Provided / as long as / suppose',
        text: "'Provided that you pay in advance, we can offer a discount.' These are slightly more formal than 'if'.",
      },
    ],
    practice: [
      {
        id: '4-1',
        type: 'choice',
        prompt: "If I ____ more money, I'd buy a bigger flat.",
        options: ['had', 'have', 'would have', 'will have'],
        answer: 'had',
        explanation: 'Second conditional: if + past simple.',
      },
      {
        id: '4-2',
        type: 'input',
        prompt: "If they ____ (leave) earlier, they wouldn't have missed the flight.",
        answer: 'had left',
        explanation: 'Third conditional: if + past perfect.',
      },
      {
        id: '4-3',
        type: 'choice',
        prompt: 'I ____ you if I had known you were in town.',
        options: ['would call', 'would have called', 'will call', 'called'],
        answer: 'would have called',
        explanation: "Unreal past needs 'would have + past participle'.",
      },
      {
        id: '4-4',
        type: 'input',
        prompt: 'If I ____ (study) medicine, I would be a doctor now.',
        answer: 'had studied',
        explanation: 'Mixed conditional: past cause, present result.',
      },
    ],
  },
  {
    id: 5,
    title: "Wishes and Unreal Situations",
    level: 'B2–C1',
    summary: {
      en: "Express regret, annoyance and preferences with wish, if only, would rather and it's time.",
      ka: 'გამოხატე სინანული, გაღიზიანება და უპირატესობა wish, if only, would rather და it’s time ფორმებით.',
    },
    intro: {
      en: 'After these expressions, the verb moves back in time, even though the meaning is present or future.',
      ka: 'ამ გამოთქმების შემდეგ ზმნა დროში უკან იწევს, მიუხედავად იმისა, რომ მნიშვნელობა აწმყოს ან მომავალს ეხება.',
    },
    howItWorks: [
      { rule: 'wish + past simple', description: 'Regret about a present situation', example: 'I wish I lived closer to work.' },
      { rule: 'wish + past perfect', description: 'Regret about the past', example: 'I wish I had studied harder.' },
      { rule: 'wish + would', description: "Annoyance or wanted change in someone's behaviour", example: 'I wish he would stop interrupting.' },
      { rule: 'would rather + subject + past', description: "Preference about someone else's action", example: "I'd rather you didn't smoke here." },
      { rule: "It's time + subject + past", description: 'Something should happen now', example: "It's time we left." },
      { rule: 'as if / as though + past', description: 'Unreal comparison', example: 'He talks as if he knew everything.' },
    ],
    examples: [
      { sentence: 'If only I had more free time!', note: "'If only' is a stronger form of 'I wish'." },
      { sentence: "I wish I hadn't said that. It upset her.", note: 'Regret about a past action.' },
      { sentence: 'I wish the neighbours would turn the music down.', note: 'Annoyance about repeated behaviour.' },
      { sentence: "It's high time the city built a new bridge.", note: "'High time' adds urgency." },
      { sentence: "She isn't the manager, but she acts as if she were.", note: "Unreal comparison; 'were' is formal, 'was' is common." },
    ],
    inRealLife: [
      { context: 'Polite preference', sentence: "I'd rather you didn't take photos in here." },
      { context: 'Complaining politely', sentence: "I wish you'd let me know earlier." },
      { context: 'Ending a meeting', sentence: "It's time we wrapped up." },
    ],
    commonMistakes: [
      { wrong: 'I wish I have more time.', correct: 'I wish I had more time.', why: "'Wish' about the present takes the past simple." },
      { wrong: 'I wish you will stop talking.', correct: 'I wish you would stop talking.', why: "Use 'would' to express annoyance." },
      { wrong: "It's time we leave.", correct: "It's time we left.", why: "After 'it's time' use the past simple for present meaning." },
    ],
    moreNotes: [
      {
        title: 'Wish or hope?',
        text: "'Hope' is used for real possibilities: 'I hope you feel better.' 'Wish' is for unreal situations: 'I wish you felt better.'",
      },
      {
        title: "Wish and 'would'",
        text: "Do not use 'wish + would' about yourself: say 'I wish I could…', not 'I wish I would…'.",
      },
    ],
    practice: [
      {
        id: '5-1',
        type: 'choice',
        prompt: "I wish I ____ a car. It's hard to travel without one.",
        options: ['have', 'had', 'would have', 'had had'],
        answer: 'had',
        explanation: 'Wish about the present takes the past simple.',
      },
      {
        id: '5-2',
        type: 'input',
        prompt: 'I wish I ____ (not / say) that. It upset her.',
        answer: "hadn't said",
        explanation: 'Regret about the past takes the past perfect.',
      },
      {
        id: '5-3',
        type: 'choice',
        prompt: "It's time we ____ home.",
        options: ['go', 'went', 'will go', 'are going'],
        answer: 'went',
        explanation: "'It's time' + past simple.",
      },
      {
        id: '5-4',
        type: 'input',
        prompt: 'I wish my neighbours ____ (stop) the noise.',
        answer: 'would stop',
        explanation: "'Wish + would' expresses annoyance about behaviour.",
      },
      {
        id: '5-5',
        type: 'choice',
        prompt: "He isn't the boss, but he acts as if he ____ the boss.",
        options: ['is', 'were', 'will be', 'has been'],
        answer: 'were',
        explanation: 'An unreal comparison uses the past form.',
      },
    ],
  },
  {
    id: 6,
    title: 'Passive Voice and Causatives',
    level: 'B2',
    summary: {
      en: 'Use the passive when the action matters more than the person doing it, and use have/get something done naturally.',
      ka: 'გამოიყენე ვნებითი გვარი, როცა მოქმედება უფრო მნიშვნელოვანია ვიდრე შემსრულებელი, და have/get something done ბუნებრივად.',
    },
    intro: {
      en: 'Form: be + past participle. Use it when the doer is unknown, unimportant or obvious, in formal writing, or to focus on the receiver.',
      ka: 'ფორმა: be + past participle. გამოიყენება მაშინ, როცა შემსრულებელი უცნობია, უმნიშვნელოა ან აშკარაა, ასევე ოფიციალურ წერაში.',
    },
    howItWorks: [
      { rule: 'Present simple', description: 'is / are + past participle', example: 'English is spoken in many countries.' },
      { rule: 'Present continuous', description: 'is / are being + past participle', example: 'The bridge is being repaired.' },
      { rule: 'Present perfect', description: 'has / have been + past participle', example: 'The office has been cleaned.' },
      { rule: 'Modals', description: 'modal + be + past participle', example: 'The forms must be signed.' },
      { rule: 'Reporting passive', description: 'It is said that… / He is said to…', example: 'He is said to be very wealthy.' },
      { rule: 'Causative', description: 'have / get + object + past participle', example: 'I had my car repaired.' },
    ],
    examples: [
      { sentence: 'The new museum was opened in 2019.', note: 'The opening is more important than who did it.' },
      { sentence: 'My bag was stolen on the train.', note: 'The thief is unknown.' },
      { sentence: 'The project will be completed by Friday.', note: 'Formal workplace language.' },
      { sentence: 'The company is believed to have lost millions.', note: 'Reporting passive with a perfect infinitive.' },
      { sentence: "We're getting the windows replaced next week.", note: 'Causative: someone else does the work.' },
    ],
    inRealLife: [
      { context: 'Workplace email', sentence: 'Your application has been received.' },
      { context: 'News report', sentence: 'Two people were injured in the accident.' },
      { context: 'Services', sentence: 'I need to have my passport renewed.' },
    ],
    commonMistakes: [
      { wrong: 'The meeting was happened last week.', correct: 'The meeting happened last week.', why: 'Intransitive verbs (happen, occur, arrive) have no passive.' },
      { wrong: 'The report is writing now.', correct: 'The report is being written now.', why: "Present continuous passive needs 'being'." },
      { wrong: 'I had my car repair yesterday.', correct: 'I had my car repaired yesterday.', why: 'The causative uses the past participle.' },
    ],
    moreNotes: [
      {
        title: "When to include 'by'",
        text: "Use 'by + agent' only when the doer is new or important: 'The novel was written by a teenager.' Do not add it when it is obvious or unknown.",
      },
      {
        title: 'Get-passive',
        text: "'Get' is more informal and often shows an event or change: 'He got promoted.' 'The window got broken.'",
      },
    ],
    practice: [
      {
        id: '6-1',
        type: 'choice',
        prompt: 'The bridge ____ at the moment.',
        options: ['is built', 'is being built', 'has built', 'builds'],
        answer: 'is being built',
        explanation: 'Present continuous passive.',
      },
      {
        id: '6-2',
        type: 'input',
        prompt: 'English ____ (speak) in more than sixty countries.',
        answer: 'is spoken',
        explanation: 'Present simple passive.',
      },
      {
        id: '6-3',
        type: 'input',
        prompt: 'He is said ____ (be) very wealthy.',
        answer: 'to be',
        explanation: 'Reporting passive: is said + to-infinitive.',
      },
      {
        id: '6-4',
        type: 'input',
        prompt: "I'm going to have my laptop ____ (repair) tomorrow.",
        answer: 'repaired',
        explanation: 'Causative: have + object + past participle.',
      },
      {
        id: '6-5',
        type: 'choice',
        prompt: 'The documents ____ by Friday.',
        options: ['must be signed', 'must sign', 'must be signing', 'must have sign'],
        answer: 'must be signed',
        explanation: 'Modal passive: modal + be + past participle.',
      },
    ],
  },
];
