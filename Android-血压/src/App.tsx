import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlarmClock,
  ArrowLeft,
  Bell,
  BookOpenText,
  Camera,
  ChartNoAxesCombined,
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Clock3,
  Droplets,
  Fingerprint,
  Filter,
  Footprints,
  HeartPulse,
  HelpCircle,
  History,
  Lock,
  Minus,
  Pencil,
  Plus,
  Settings,
  Star,
  X,
} from 'lucide-react';

type AppView =
  | 'launchSplash'
  | 'launchLanguage'
  | 'launchDisclaimer'
  | 'launchFeatureIntro'
  | 'launchFeatureOne'
  | 'launchFeatureTwo'
  | 'launchProfile'
  | 'home'
  | 'trackerHub'
  | 'infoHub'
  | 'infoDetail'
  | 'settingsHub'
  | 'settingsReminder'
  | 'settingsProfile'
  | 'settingsLanguage'
  | 'settingsExport'
  | 'settingsRate'
  | 'settingsTerms'
  | 'settingsPrivacy'
  | 'measureGuide'
  | 'measurePermission'
  | 'measurePrepare'
  | 'measureRunning'
  | 'measureResult'
  | 'heartHistory'
  | 'measureTimeout'
  | 'bpOverview'
  | 'bpRecord'
  | 'bpReport'
  | 'bpHistory'
  | 'bsOverview'
  | 'bsRecord'
  | 'bsReport'
  | 'bsHistory'
  | 'waterOverview'
  | 'waterHistory'
  | 'waterReminder'
  | 'generalReminder'
  | 'stepCount'
  | 'weightTracker'
  | 'weightHistory'
  | 'weightRecord'
  | 'weightReport';

type Sheet = 'recent' | 'pressure' | 'sugar' | 'weight' | 'hydrate' | 'steps' | null;
type CompletionEffectTarget = 'heart' | 'bp' | 'bs' | 'weight';

type HeroCard = {
  key: 'heart' | 'pressure' | 'sugar';
  title: string;
  button: string;
  titleClass: string;
  cardClass: string;
  buttonClass: string;
  art: ReactNode;
};

type QuickItem = {
  key: Extract<Sheet, 'weight' | 'hydrate' | 'steps'>;
  title: string;
  art: ReactNode;
  circleClass: string;
};

type BloodPressureRecord = {
  id: number;
  sys: number;
  dia: number;
  pulse: number;
  time: string;
  note: string;
};

type BloodSugarType = 'Fasting' | 'Before meal' | 'After meal';

type BloodSugarRecord = {
  id: number;
  unit: number;
  state: string;
  type: BloodSugarType;
  time: string;
};

type WaterRecord = {
  id: number;
  time: string;
  incrementValue: string;
};

type WaterReminderCard = {
  id: number;
  label: string;
  time: string;
  enabled: boolean;
  dayList: string[];
};

type WeightRecord = {
  id: number;
  weight: number;
  height: number;
  bmi: number;
  time: string;
  status: string;
  note?: string;
};

type ReminderType = 'Blood Pressure' | 'Blood Sugar' | 'Heart Rate' | 'Weight & BMI' | 'Hydrate';

type ReminderEntry = {
  id: number;
  type: ReminderType;
  time: string;
  note: string;
  date: string;
  enabled: boolean;
  dayList: string[];
};

type HeartRecord = {
  id: number;
  heartRate: number;
  stress: number;
  time: string;
};

type InfoArticleCategory = 'Heart' | 'Blood Pressure' | 'Blood Sugar' | 'Weight & BMI';
type InfoArticleStyle = 'feature' | 'split' | 'compact';

type InfoArticle = {
  id: string;
  title: string;
  category: InfoArticleCategory;
  excerpt: string;
  readTime: string;
  art: 'doctor' | 'monitor' | 'family' | 'produce' | 'kitchen' | 'heart' | 'sugar';
  imageSrc?: string;
  sourceLink: string;
  style: InfoArticleStyle;
  sections: Array<{
    title: string;
    text: string;
  }>;
};

type AdviceItem = {
  heading: string;
  body: string;
};

const heroCards: HeroCard[] = [
  {
    key: 'heart',
    title: 'Heart Rate',
    button: 'Measure',
    titleClass: 'text-[#4D78D6]',
    cardClass: 'bg-[#EAF2FF]',
    buttonClass: 'bg-[linear-gradient(90deg,#6D97F0_0%,#5B86E5_42%,#4A73CF_100%)]',
    art: <CuteHeartHeroArt />,
  },
  {
    key: 'pressure',
    title: 'Blood Pressure',
    button: 'Record',
    titleClass: 'text-[#5B88C4]',
    cardClass: 'bg-[#DDEBFA]',
    buttonClass: 'bg-[linear-gradient(90deg,#6D97CF_0%,#6A9FDB_44%,#75B5E8_100%)]',
    art: <HomeHeroArt src="/home-icons/blood-pressure.png" alt="Blood Pressure" />,
  },
  {
    key: 'sugar',
    title: 'Blood Suagar',
    button: 'Record',
    titleClass: 'text-[#EA7967]',
    cardClass: 'bg-[#FCE8E1]',
    buttonClass: 'bg-[linear-gradient(90deg,#EE8C79_0%,#EC8673_44%,#E87D6B_100%)]',
    art: <HomeHeroArt src="/home-icons/blood-sugar.png" alt="Blood Sugar" />,
  },
];

const exclusiveAdviceSets: Record<'bloodPressure' | 'bloodSugar' | 'heartRate' | 'weight', AdviceItem[]> = {
  bloodPressure: [
    {
      heading: 'Rest and Monitor',
      body: 'Take a break and sit or lie down in a comfortable position. Monitor your heart rate for a few minutes to ensure accuracy.',
    },
    {
      heading: 'Check for Other Symptoms',
      body: 'Pay attention to any other symptoms you might be experiencing, such as dizziness, shortness of breath, chest pain, or fainting. If you have severe symptoms or concerns, seek medical attention immediately.',
    },
    {
      heading: 'Practice Deep Breathing',
      body: 'Take slow, deep breaths to help calm your body and potentially lower your heart rate.',
    },
    {
      heading: 'Stay Hydrated',
      body: 'Ensure you are well-hydrated by drinking plenty of water.',
    },
  ],
  bloodSugar: [
    {
      heading: 'Pair Carbs With Protein',
      body: 'Choose a balanced snack or meal so glucose rises more steadily and you feel full for longer.',
    },
    {
      heading: 'Take a Short Walk',
      body: 'A light walk after eating can support glucose use and help your reading settle back into range.',
    },
    {
      heading: 'Review Your Meal Timing',
      body: 'Notice whether this reading happened before or after a meal and compare it with what you ate.',
    },
    {
      heading: 'Keep Logging Consistently',
      body: 'Track patterns across a few days before making big changes so your trends are easier to understand.',
    },
  ],
  heartRate: [
    {
      heading: 'Pause and Recheck',
      body: 'Sit still for a moment, relax your shoulders, and take another reading after your breathing becomes steady.',
    },
    {
      heading: 'Notice Stress Signals',
      body: 'Caffeine, poor sleep, and emotional stress can all push heart rate higher than usual during the day.',
    },
    {
      heading: 'Slow the Pace',
      body: 'Gentle breathing or a short reset can help your body shift out of a tense state more quickly.',
    },
    {
      heading: 'Escalate When Needed',
      body: 'If you also have chest discomfort, fainting, or severe shortness of breath, seek urgent care promptly.',
    },
  ],
  weight: [
    {
      heading: 'Focus on Weekly Trends',
      body: 'Day-to-day changes are normal. Pay more attention to your overall trend than to a single reading.',
    },
    {
      heading: 'Track Under Similar Conditions',
      body: 'Weigh at a similar time of day and in similar clothing to keep your records easier to compare.',
    },
    {
      heading: 'Support Recovery',
      body: 'Sleep, hydration, and regular meals all affect body weight and can change the number you see.',
    },
    {
      heading: 'Set One Small Goal',
      body: 'Choose one habit to improve this week, such as walking more, adding protein, or drinking enough water.',
    },
  ],
};


const bloodSugarFilterIcons = {
  all: '\u{1F493}',
  default: '\u2B50',
  fasting: '\u{1F964}',
  beforeEating: '\u{1F354}',
  afterEating1h: '\u{1F369}',
  afterEating2h: '\u{1F366}',
  beforeBedtime: '\u{1F6CF}\uFE0F',
  beforeWorkout: '\u{1F4AA}',
  afterWorkout: '\u{1F3CB}\uFE0F',
} as const;

function bloodSugarTypeLabel(type: BloodSugarType) {
  return type === 'Before meal' ? 'Before eating' : type === 'After meal' ? 'After eating (1h)' : 'Default';
}

function bloodSugarFilterIcon(label: string) {
  switch (label) {
    case 'All':
      return bloodSugarFilterIcons.all;
    case 'Default':
      return bloodSugarFilterIcons.default;
    case 'During fasting':
      return bloodSugarFilterIcons.fasting;
    case 'Before eating':
      return bloodSugarFilterIcons.beforeEating;
    case 'After eating (1h)':
      return bloodSugarFilterIcons.afterEating1h;
    case 'After eating (2h)':
      return bloodSugarFilterIcons.afterEating2h;
    case 'Before bedtime':
      return bloodSugarFilterIcons.beforeBedtime;
    case 'Before workout':
      return bloodSugarFilterIcons.beforeWorkout;
    case 'After workout':
      return bloodSugarFilterIcons.afterWorkout;
    default:
      return bloodSugarFilterIcons.default;
  }
}

function bloodSugarTypeIcon(type: BloodSugarType) {
  return bloodSugarFilterIcon(bloodSugarTypeLabel(type));
}

const quickItems: QuickItem[] = [
  {
    key: 'weight',
    title: 'Weight & BMI',
    circleClass: 'bg-[#F7F0D9]',
    art: <HomeQuickArt src="/home-icons/bmi.png" alt="Weight & BMI" />,
  },
  {
    key: 'hydrate',
    title: 'Hydrate',
    circleClass: 'bg-[#E3F7FA]',
    art: <HomeQuickArt src="/home-icons/hydrate.png" alt="Hydrate" />,
  },
  {
    key: 'steps',
    title: 'StepCount',
    circleClass: 'bg-[#FFF1CB]',
    art: <HomeQuickArt src="/home-icons/steps.png" alt="Step Count" />,
  },
];

const infoArticles: InfoArticle[] = [
  {
    id: 'bp-what-is',
    title: 'What is Blood Pressure?',
    category: 'Blood Pressure',
    excerpt: 'Understand what systolic and diastolic pressure mean before comparing your daily readings.',
    readTime: '4 min',
    art: 'monitor',
    imageSrc: 'https://healthtracker.pbd-tool.com/img/bp-073001.jpg',
    sourceLink: 'https://www.cdc.gov/high-blood-pressure/about/',
    style: 'feature',
    sections: [
      { title: 'The basics', text: 'Blood pressure is the force of blood pushing against your artery walls. It is written as two numbers: systolic pressure on top and diastolic pressure below.' },
      { title: 'Why two numbers matter', text: 'The upper number reflects pressure while the heart is beating. The lower number reflects pressure while the heart relaxes. Watching both over time gives a clearer picture than looking at one reading alone.' },
      { title: 'What to track', text: 'Measure at similar times each day, stay still for a moment before taking a reading, and compare trends inside the app instead of reacting to one isolated result.' },
    ],
  },
  {
    id: 'bp-types',
    title: 'Types of Hypertension',
    category: 'Blood Pressure',
    excerpt: 'See how normal, elevated, stage 1, and stage 2 blood pressure are grouped and reviewed.',
    readTime: '5 min',
    art: 'doctor',
    imageSrc: 'https://healthtracker.pbd-tool.com/img/bp-073002.jpg',
    sourceLink: 'https://www.cdc.gov/high-blood-pressure/about/',
    style: 'split',
    sections: [
      { title: 'Category guide', text: 'Blood pressure is often grouped as normal, elevated, stage 1 hypertension, and stage 2 hypertension. Each range reflects a different level of follow-up and lifestyle attention.' },
      { title: 'Why categories help', text: 'Grouping readings makes it easier to understand whether a number is a one-time fluctuation or part of a pattern that needs closer tracking.' },
      { title: 'How to use it in the app', text: 'Use Tracker and History together so you can see which category appears most often and whether your readings are moving in a healthier direction.' },
    ],
  },
  {
    id: 'bp-home-monitoring',
    title: 'Home Monitoring Techniques',
    category: 'Blood Pressure',
    excerpt: 'Build a calmer home routine so repeat blood pressure readings are easier to compare.',
    readTime: '6 min',
    art: 'family',
    imageSrc: 'https://healthtracker.pbd-tool.com/img/bp-073003.jpg',
    sourceLink: 'https://www.cdc.gov/high-blood-pressure/about/',
    style: 'compact',
    sections: [
      { title: 'Before you start', text: 'Sit upright, rest for a few minutes, and keep your arm supported. Avoid rushing in from exercise or measuring right after caffeine.' },
      { title: 'During the reading', text: 'Stay quiet and keep your body still. Small changes in posture or movement can make back-to-back readings look more different than they really are.' },
      { title: 'After the reading', text: 'Save the result immediately and compare it with readings taken under similar conditions so your trend line is more useful.' },
    ],
  },
  {
    id: 'bp-dash-diet',
    title: 'DASH Diet for Blood Pressure Control',
    category: 'Blood Pressure',
    excerpt: 'A lower-sodium, higher-fiber meal pattern can support steadier blood pressure trends.',
    readTime: '5 min',
    art: 'produce',
    imageSrc: 'https://healthtracker.pbd-tool.com/img/bp-073004.jpg',
    sourceLink: 'https://www.cdc.gov/high-blood-pressure/about/',
    style: 'feature',
    sections: [
      { title: 'Food pattern', text: 'The DASH approach emphasizes fruits, vegetables, whole grains, lean proteins, and lower-sodium choices to support healthier pressure levels.' },
      { title: 'Small daily choices', text: 'Simple shifts such as lighter sauces, less packaged food, and more potassium-rich meals can gradually make readings easier to manage.' },
      { title: 'Tracking with the app', text: 'When you keep meals more consistent, it becomes easier to connect food habits with pressure changes you see in Tracker.' },
    ],
  },
  {
    id: 'bp-medications',
    title: 'Medications for Hypertension',
    category: 'Blood Pressure',
    excerpt: 'Learn why medication timing and consistent tracking can matter when reviewing blood pressure.',
    readTime: '5 min',
    art: 'kitchen',
    imageSrc: 'https://healthtracker.pbd-tool.com/img/bp-073005.jpg',
    sourceLink: 'https://www.cdc.gov/high-blood-pressure/about/',
    style: 'split',
    sections: [
      { title: 'Why timing matters', text: 'Blood pressure medication works best when taken as directed. Logging readings around the same time each day makes it easier to notice how well a routine is working.' },
      { title: 'What to note', text: 'If a reading feels unusual, save the note and timing in the app so later comparisons have more context.' },
      { title: 'Stay consistent', text: 'Do not judge medication changes from one number alone. Use repeated logs and discuss long-term patterns with a clinician when needed.' },
    ],
  },
  {
    id: 'heart-how-it-works',
    title: 'How Your Heart Works',
    category: 'Heart',
    excerpt: 'A simple overview of how the heart pumps blood and why rhythm changes can affect how you feel.',
    readTime: '4 min',
    art: 'heart',
    imageSrc: 'https://healthtracker.pbd-tool.com/img/hr-073001.jpg',
    sourceLink: 'https://www.cdc.gov/high-blood-pressure/about/',
    style: 'compact',
    sections: [
      { title: 'A steady pump', text: 'The heart moves blood through the body with a repeating beat and recovery cycle. Small rhythm changes are normal, but patterns still matter.' },
      { title: 'Why heart rate shifts', text: 'Activity, stress, sleep, hydration, and illness can all push heart rate up or down. Looking at repeated trends helps you understand what is temporary.' },
      { title: 'What to compare', text: 'Try comparing readings taken under similar conditions, such as at rest in the morning or after the same kind of activity.' },
    ],
  },
  {
    id: 'heart-attack-symptoms',
    title: 'Recognizing Heart Attack Symptoms',
    category: 'Heart',
    excerpt: 'Know which warning signs should never be ignored when chest discomfort or unusual symptoms appear.',
    readTime: '5 min',
    art: 'heart',
    imageSrc: 'https://healthtracker.pbd-tool.com/img/hr-073001.jpg',
    sourceLink: 'https://www.cdc.gov/high-blood-pressure/about/',
    style: 'feature',
    sections: [
      { title: 'Common warning signs', text: 'Chest pressure, shortness of breath, sweating, nausea, pain in the arm or jaw, and sudden weakness are all symptoms that should be taken seriously.' },
      { title: 'Do not wait too long', text: 'Symptoms do not always look dramatic. If something feels clearly unusual, it is safer to seek help than to keep checking measurements and waiting.' },
      { title: 'What the app is for', text: 'This app helps with routine tracking, but emergency symptoms should always be handled as a medical priority first.' },
    ],
  },
  {
    id: 'heart-exercise',
    title: 'Exercise for Heart Health',
    category: 'Heart',
    excerpt: 'Regular movement can support circulation, endurance, and steadier recovery over time.',
    readTime: '4 min',
    art: 'heart',
    imageSrc: 'https://healthtracker.pbd-tool.com/img/hr-073001.jpg',
    sourceLink: 'https://www.cdc.gov/high-blood-pressure/about/',
    style: 'split',
    sections: [
      { title: 'Build consistency', text: 'A moderate routine done often is usually more helpful than rare intense workouts. Walking, cycling, and light cardio all support heart health.' },
      { title: 'Use your readings wisely', text: 'Watch how heart rate changes before activity, right after activity, and after recovery. That pattern often tells more than a single peak number.' },
      { title: 'Recover well', text: 'Rest, hydration, and sleep all influence how your heart responds to exercise. Good habits make the trend easier to read.' },
    ],
  },
  {
    id: 'heart-cholesterol',
    title: 'Cholesterol & Heart Disease',
    category: 'Heart',
    excerpt: 'Cholesterol levels and heart health are closely linked, especially when paired with blood pressure trends.',
    readTime: '4 min',
    art: 'heart',
    imageSrc: 'https://healthtracker.pbd-tool.com/img/hr-073001.jpg',
    sourceLink: 'https://www.cdc.gov/high-blood-pressure/about/',
    style: 'compact',
    sections: [
      { title: 'Why cholesterol matters', text: 'High cholesterol can contribute to plaque buildup in arteries, which makes it harder for blood to move freely and raises long-term cardiovascular risk.' },
      { title: 'Patterns work together', text: 'Blood pressure, cholesterol, weight, and activity do not act alone. Looking at them together gives a stronger overall picture of heart health.' },
      { title: 'Daily support', text: 'Balanced meals, movement, and consistent check-ins are often the habits that make the clearest difference over time.' },
    ],
  },
  {
    id: 'sugar-metabolism',
    title: 'Understanding Glucose Metabolism',
    category: 'Blood Sugar',
    excerpt: 'Learn how food, insulin, and daily routine shape the blood sugar values you record.',
    readTime: '4 min',
    art: 'sugar',
    imageSrc: 'https://healthtracker.pbd-tool.com/img/hr-073001.jpg',
    sourceLink: 'https://www.cdc.gov/high-blood-pressure/about/',
    style: 'feature',
    sections: [
      { title: 'How glucose moves', text: 'After you eat, carbohydrates break down into glucose. Insulin helps move that glucose from the blood into cells where it can be used for energy.' },
      { title: 'Why values change', text: 'Fasting, before-meal, and after-meal readings tell different parts of the story. Food timing, sleep, movement, and stress can all change the result.' },
      { title: 'Best way to review', text: 'Group records by meal state and compare similar times of day. That makes the patterns inside Tracker much easier to understand.' },
    ],
  },
  {
    id: 'sugar-type1-vs-type2',
    title: 'Type 1 vs Type 2 Diabetes',
    category: 'Blood Sugar',
    excerpt: 'See the basic difference between type 1 and type 2 diabetes and why ongoing tracking still matters.',
    readTime: '5 min',
    art: 'sugar',
    imageSrc: 'https://healthtracker.pbd-tool.com/img/hr-073002.jpg',
    sourceLink: 'https://www.cdc.gov/high-blood-pressure/about/',
    style: 'split',
    sections: [
      { title: 'Different causes', text: 'Type 1 diabetes involves the body producing little or no insulin, while type 2 diabetes is more commonly tied to insulin resistance and how the body responds to insulin.' },
      { title: 'Shared goal', text: 'No matter the type, trend awareness still helps. Consistent records make it easier to spot patterns, triggers, and changes that need attention.' },
      { title: 'Use notes well', text: 'Saving meal state and timing with each result gives more context than a number alone.' },
    ],
  },
  {
    id: 'sugar-cgm',
    title: 'Continuous Glucose Monitors (CGMs)',
    category: 'Blood Sugar',
    excerpt: 'CGMs show how blood sugar moves across the day and can complement manual logs.',
    readTime: '4 min',
    art: 'sugar',
    imageSrc: 'https://healthtracker.pbd-tool.com/img/hr-073003.jpg',
    sourceLink: 'https://www.cdc.gov/high-blood-pressure/about/',
    style: 'compact',
    sections: [
      { title: 'What a CGM adds', text: 'A continuous monitor can reveal the shape of your blood sugar curve between meals, during sleep, or after exercise.' },
      { title: 'Why manual logs still help', text: 'Manual records add context such as meal type, timing, and notes. That extra context explains why a rise or drop happened.' },
      { title: 'Look for trends', text: 'The strongest insight usually comes from repeated patterns, not one single spike.' },
    ],
  },
  {
    id: 'sugar-hypoglycemia',
    title: 'Hypoglycemia: Causes & Management',
    category: 'Blood Sugar',
    excerpt: 'Low blood sugar can happen for several reasons, so pattern tracking and quick action both matter.',
    readTime: '4 min',
    art: 'sugar',
    imageSrc: 'https://healthtracker.pbd-tool.com/img/hr-073004.jpg',
    sourceLink: 'https://www.cdc.gov/high-blood-pressure/about/',
    style: 'feature',
    sections: [
      { title: 'Why lows happen', text: 'Delayed meals, extra activity, medication timing, or not enough intake can all cause blood sugar to dip lower than expected.' },
      { title: 'Recognize the pattern', text: 'If low values happen around the same time or after the same routine, that pattern is worth recording and reviewing.' },
      { title: 'Respond and record', text: 'Treat the low promptly, then save the context in the app so future prevention becomes easier.' },
    ],
  },
  {
    id: 'bmi-calculating',
    title: 'Calculating & Interpreting BMI',
    category: 'Weight & BMI',
    excerpt: 'BMI combines height and weight into a simple range that is useful for trends, not judgment.',
    readTime: '4 min',
    art: 'produce',
    imageSrc: 'https://healthtracker.pbd-tool.com/img/bmi-073001.jpg',
    sourceLink: 'https://www.cdc.gov/high-blood-pressure/about/',
    style: 'split',
    sections: [
      { title: 'What BMI means', text: 'BMI is calculated from height and weight to place a result into broad categories such as underweight, normal, overweight, or obese.' },
      { title: 'Use it as a trend', text: 'One BMI value is only a snapshot. Repeated logs are more helpful for seeing whether your routine is moving in the direction you want.' },
      { title: 'Pair it with habits', text: 'Weight, sleep, food choices, and activity all help explain why BMI is changing.' },
    ],
  },
  {
    id: 'bmi-obesity-risks',
    title: 'Health Risks of Obesity',
    category: 'Weight & BMI',
    excerpt: 'Weight-related health risks often overlap with blood pressure, sugar, sleep, and energy levels.',
    readTime: '5 min',
    art: 'kitchen',
    imageSrc: 'https://healthtracker.pbd-tool.com/img/bmi-073002.jpg',
    sourceLink: 'https://www.cdc.gov/high-blood-pressure/about/',
    style: 'compact',
    sections: [
      { title: 'Connected systems', text: 'Higher weight can affect blood pressure, blood sugar, sleep quality, joint comfort, and overall energy.' },
      { title: 'Why trends matter', text: 'Steady tracking helps you notice whether changes are short-lived or becoming a real pattern.' },
      { title: 'Think long term', text: 'Sustainable progress usually comes from repeatable routines, not extreme short-term plans.' },
    ],
  },
  {
    id: 'bmi-metabolism',
    title: 'Metabolism Myths & Facts',
    category: 'Weight & BMI',
    excerpt: 'Metabolism is only one part of the picture; routine and consistency still matter most.',
    readTime: '4 min',
    art: 'produce',
    imageSrc: 'https://healthtracker.pbd-tool.com/img/bmi-073003.jpg',
    sourceLink: 'https://www.cdc.gov/high-blood-pressure/about/',
    style: 'feature',
    sections: [
      { title: 'Beyond one explanation', text: 'Metabolism influences energy use, but sleep, food quality, portion size, stress, and movement all shape weight trends too.' },
      { title: 'Avoid quick myths', text: 'One special food or shortcut rarely changes the whole picture. Consistent habits tend to matter more than dramatic claims.' },
      { title: 'Track what repeats', text: 'The best clues usually come from routines you can see again and again in the app.' },
    ],
  },
  {
    id: 'bmi-surgery',
    title: 'Bariatric Surgery Options',
    category: 'Weight & BMI',
    excerpt: 'Some weight care plans include surgery, but long-term support and habit tracking still matter.',
    readTime: '4 min',
    art: 'doctor',
    imageSrc: 'https://healthtracker.pbd-tool.com/img/bmi-073004.jpg',
    sourceLink: 'https://www.cdc.gov/high-blood-pressure/about/',
    style: 'split',
    sections: [
      { title: 'A treatment pathway', text: 'Bariatric surgery is one possible option in some care plans, especially when weight-related health risks are significant.' },
      { title: 'Why follow-up matters', text: 'Even with a procedure, long-term routines around meals, activity, and progress monitoring still matter.' },
      { title: 'Use records as support', text: 'Consistent logs can make follow-up conversations more concrete and easier to review.' },
    ],
  },
  {
    id: 'bmi-sustainable-loss',
    title: 'Sustainable Weight Loss Strategies',
    category: 'Weight & BMI',
    excerpt: 'Repeatable habits usually work better than all-or-nothing plans when you want lasting change.',
    readTime: '5 min',
    art: 'family',
    imageSrc: 'https://healthtracker.pbd-tool.com/img/bmi-073005.jpg',
    sourceLink: 'https://www.cdc.gov/high-blood-pressure/about/',
    style: 'compact',
    sections: [
      { title: 'Make it repeatable', text: 'A routine that is realistic most days tends to work better than a plan that feels perfect for one week and impossible the next.' },
      { title: 'Measure the basics', text: 'Tracking weight, BMI, sleep, food rhythm, and activity helps you connect habits to the trend line you see in the app.' },
      { title: 'Look for consistency', text: 'Small wins repeated often are usually what create lasting progress.' },
    ],
  },
];

const infoArticleLookup = Object.fromEntries(infoArticles.map((article) => [article.id, article])) as Record<string, InfoArticle>;

const seededBpRecords: BloodPressureRecord[] = [
  { id: 1003, sys: 118, dia: 76, pulse: 72, time: 'Dec 13,2024 07:45', note: 'Normal' },
  { id: 1002, sys: 126, dia: 82, pulse: 77, time: 'Dec 12,2024 21:10', note: 'Hypertension.Stage 1' },
  { id: 1001, sys: 112, dia: 74, pulse: 69, time: 'Dec 11,2024 10:01', note: 'Normal' },
];

const seededBsRecords: BloodSugarRecord[] = [
  { id: 2003, unit: 5.2, state: 'Normal', type: 'Fasting', time: 'Dec 13,2024 07:30' },
  { id: 2002, unit: 6.8, state: 'Pre-diabetes', type: 'After meal', time: 'Dec 12,2024 18:25' },
  { id: 2001, unit: 4.7, state: 'Normal', type: 'Before meal', time: 'Dec 11,2024 11:40' },
];

const seededWeightRecords: WeightRecord[] = [
  { id: 3003, weight: 68, height: 172, bmi: 23.0, time: 'Dec 13,2024 08:10', status: 'Normal', note: 'After breakfast' },
  { id: 3002, weight: 69, height: 172, bmi: 23.3, time: 'Dec 12,2024 08:10', status: 'Normal', note: 'After lunch' },
  { id: 3001, weight: 70, height: 172, bmi: 23.7, time: 'Dec 11,2024 08:10', status: 'Normal', note: 'At night' },
];

const seededReminderEntries: ReminderEntry[] = [
  {
    id: 4001,
    type: 'Blood Pressure',
    time: '06:54',
    note: 'After Meal',
    date: 'Apr 28, 2026',
    enabled: true,
    dayList: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
  },
  {
    id: 4002,
    type: 'Blood Sugar',
    time: '11:30',
    note: 'Before lunch',
    date: 'Apr 28, 2026',
    enabled: true,
    dayList: ['Daily'],
  },
  {
    id: 4003,
    type: 'Heart Rate',
    time: '18:18',
    note: 'Default',
    date: 'Apr 28, 2026',
    enabled: false,
    dayList: ['Sun', 'Mon'],
  },
  {
    id: 4004,
    type: 'Weight & BMI',
    time: '18:18',
    note: 'At night',
    date: 'Apr 28, 2026',
    enabled: false,
    dayList: ['Sun', 'Mon'],
  },
  {
    id: 4005,
    type: 'Hydrate',
    time: '14:00',
    note: 'At noon',
    date: 'Apr 28, 2026',
    enabled: true,
    dayList: ['Daily'],
  },
];

const seededHeartRecords: HeartRecord[] = [
  { id: 5002, heartRate: 99, stress: 55, time: '2024-01-01 12:12' },
  { id: 5001, heartRate: 99, stress: 55, time: '2024-01-01 12:12' },
];

function App() {
  const [view, setView] = useState<AppView>('launchSplash');
  const [activeSheet, setActiveSheet] = useState<Sheet>(null);
  const [launchProgress, setLaunchProgress] = useState(0);
  const [languageExitSheetOpen, setLanguageExitSheetOpen] = useState(false);
  const [launchProfileSheetOpen, setLaunchProfileSheetOpen] = useState(false);
  const [launchProfileKeyboardOpen, setLaunchProfileKeyboardOpen] = useState(false);
  const [launchProfileAgeDirty, setLaunchProfileAgeDirty] = useState(false);
  const [measureTipsSheetOpen, setMeasureTipsSheetOpen] = useState(false);
  const [settingsRateSheetOpen, setSettingsRateSheetOpen] = useState(false);
  const [settingsRateValue, setSettingsRateValue] = useState(1);
  const [settingsExportSheetOpen, setSettingsExportSheetOpen] = useState(false);
  const [settingsExportType, setSettingsExportType] = useState<
    'Blood Pressure' | 'Blood Sugar' | 'Heart Rate' | 'Weight & BMI'
  >('Blood Pressure');
  const [progress, setProgress] = useState(0);
  const [heartRate, setHeartRate] = useState(0);
  const [stress, setStress] = useState(0);
  const [didShowMeasureGuide, setDidShowMeasureGuide] = useState(false);
  const [didShowMeasurePermission, setDidShowMeasurePermission] = useState(false);
  const [bpSys, setBpSys] = useState('100');
  const [bpDia, setBpDia] = useState('70');
  const [bpPulse, setBpPulse] = useState('77');
  const [bpRecordDate, setBpRecordDate] = useState(new Date(2024, 11, 11, 6, 54));
  const [bpRecords, setBpRecords] = useState<BloodPressureRecord[]>(seededBpRecords);
  const [activeBpRecordId, setActiveBpRecordId] = useState<number | null>(null);
  const [bpReportFromHistory, setBpReportFromHistory] = useState(false);
  const [bpRecordReturnView, setBpRecordReturnView] = useState<'bpOverview' | 'trackerHub'>('bpOverview');
  const [bsUnit, setBsUnit] = useState(5.8);
  const [bsType, setBsType] = useState<BloodSugarType>('Fasting');
  const [bsRecords, setBsRecords] = useState<BloodSugarRecord[]>(seededBsRecords);
  const [activeBsRecordId, setActiveBsRecordId] = useState<number | null>(null);
  const [bsReportFromHistory, setBsReportFromHistory] = useState(false);
  const [bsRecordReturnView, setBsRecordReturnView] = useState<'bsOverview' | 'trackerHub' | 'home'>('bsOverview');
  const [waterRecords, setWaterRecords] = useState<WaterRecord[]>([]);
  const [waterGoal, setWaterGoal] = useState(2000);
  const [waterReminderEnabled, setWaterReminderEnabled] = useState(true);
  const [waterReminderReturnView, setWaterReminderReturnView] = useState<'waterOverview' | 'trackerHub' | 'settingsHub' | 'weightReport' | 'bpOverview'>('waterOverview');
  const [waterReminderTimes, setWaterReminderTimes] = useState([
    '08:00',
    '10:00',
    '12:00',
    '14:00',
    '16:00',
    '18:00',
    '20:00',
    '22:00',
  ]);
  const [waterReminderCards, setWaterReminderCards] = useState<WaterReminderCard[]>([
    { id: 1, label: 'After Wake up', time: '08:00', enabled: true, dayList: ['Mon', 'Thu', 'Fri'] },
    { id: 2, label: 'After Wake up', time: '12:00', enabled: false, dayList: ['Daily'] },
    { id: 3, label: 'After Wake up', time: '18:18', enabled: true, dayList: ['Sun', 'Mon'] },
  ]);
  const [waterCupAmount, setWaterCupAmount] = useState(200);
  const [waterCupEditOpen, setWaterCupEditOpen] = useState(false);
  const [waterDraftCupAmount, setWaterDraftCupAmount] = useState('200');
  const [waterGoalEditOpen, setWaterGoalEditOpen] = useState(false);
  const [waterDraftGoalAmount, setWaterDraftGoalAmount] = useState('2000');
  const [waterHistorySelectMode, setWaterHistorySelectMode] = useState(false);
  const [selectedWaterRecordIds, setSelectedWaterRecordIds] = useState<number[]>([]);
  const [waterGuideStep, setWaterGuideStep] = useState<'drink' | 'alarm' | 'done'>('drink');
  const [reminderEntries, setReminderEntries] = useState<ReminderEntry[]>(seededReminderEntries);
  const [weightValue, setWeightValue] = useState('40.0');
  const [weightHeight, setWeightHeight] = useState('160');
  const [weightNote, setWeightNote] = useState('Default');
  const [weightNoteSheetOpen, setWeightNoteSheetOpen] = useState(false);
  const [weightRecordDate, setWeightRecordDate] = useState('2024-12-11T06:54');
  const [weightRecords, setWeightRecords] = useState<WeightRecord[]>(seededWeightRecords);
  const [activeWeightRecordId, setActiveWeightRecordId] = useState<number | null>(null);
  const [weightReportFromHistory, setWeightReportFromHistory] = useState(false);
  const [weightRecordReturnView, setWeightRecordReturnView] = useState<'weightTracker' | 'trackerHub'>('weightTracker');
  const [trackerPanel, setTrackerPanel] = useState<'bp' | 'bs' | 'weight'>('bp');
  const [heartRecords, setHeartRecords] = useState<HeartRecord[]>(seededHeartRecords);
  const [activeHeartRecordId, setActiveHeartRecordId] = useState<number | null>(seededHeartRecords[0]?.id ?? null);
  const [heartResultReturnView, setHeartResultReturnView] = useState<AppView>('home');
  const [selectedInfoArticle, setSelectedInfoArticle] = useState<InfoArticle | null>(null);
  const [infoReturnView, setInfoReturnView] = useState<AppView>('infoHub');
  const [infoCategory, setInfoCategory] = useState<'All' | InfoArticleCategory>('All');
  const [currentLanguage, setCurrentLanguage] = useState('English');
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [profileGender, setProfileGender] = useState<'Male' | 'Female'>('Male');
  const [profileAge, setProfileAge] = useState('45 years old');
  const [profileHeightValue, setProfileHeightValue] = useState('175.0cm');
  const [profileWeightValue, setProfileWeightValue] = useState('50.0kg');
  const [measureNotificationPromptOpen, setMeasureNotificationPromptOpen] = useState(false);
  const [pendingHomeBloodPressureGuide, setPendingHomeBloodPressureGuide] = useState(false);
  const [showHomeBloodPressureGuide, setShowHomeBloodPressureGuide] = useState(false);
  const [didShowHomeBloodPressureGuide, setDidShowHomeBloodPressureGuide] = useState(false);
  const [bpEmptyGuideDismissed, setBpEmptyGuideDismissed] = useState(false);
  const [bsEmptyGuideDismissed, setBsEmptyGuideDismissed] = useState(false);
  const [weightEmptyGuideDismissed, setWeightEmptyGuideDismissed] = useState(false);
  const [trackerBpGuideDismissed, setTrackerBpGuideDismissed] = useState(false);
  const [trackerBsGuideDismissed, setTrackerBsGuideDismissed] = useState(false);
  const [trackerWeightGuideDismissed, setTrackerWeightGuideDismissed] = useState(false);
  const [deleteConfirmTarget, setDeleteConfirmTarget] = useState<null | 'heart' | 'bp' | 'bs' | 'weight'>(null);
  const [completionEffectTarget, setCompletionEffectTarget] = useState<CompletionEffectTarget | null>(null);

  useEffect(() => {
    if (view !== 'launchSplash') {
      return;
    }

    setLaunchProgress(0);

    const timer = window.setInterval(() => {
      setLaunchProgress((current) => {
        const next = Math.min(current + 2, 100);
        if (next >= 100) {
          window.clearInterval(timer);
          window.setTimeout(() => setView('launchLanguage'), 180);
        }
        return next;
      });
    }, 36);

    return () => window.clearInterval(timer);
  }, [view]);

  useEffect(() => {
    if (view !== 'measureRunning') {
      return;
    }

    setProgress(0);
    setHeartRate(0);
    setStress(0);

    const timer = window.setInterval(() => {
      setProgress((current) => {
        const next = Math.min(current + 4, 100);
        setHeartRate(Math.min(77, 54 + Math.round(next * 0.23)));
        setStress(Math.min(40, 12 + Math.round(next * 0.28)));
        if (next >= 100) {
          window.clearInterval(timer);
          window.setTimeout(() => finishHeartMeasurement(), 450);
        }
        return next;
      });
    }, 220);

    return () => window.clearInterval(timer);
  }, [view]);

  useEffect(() => {
    if (view !== 'measurePrepare') {
      return;
    }

    const timer = window.setTimeout(() => setView('measureRunning'), 900);
    return () => window.clearTimeout(timer);
  }, [view]);

  useEffect(() => {
    if (view === 'measureGuide' && !notificationsEnabled) {
      setMeasureNotificationPromptOpen(true);
      return;
    }

    setMeasureNotificationPromptOpen(false);
  }, [notificationsEnabled, view]);

  useEffect(() => {
    if (view === 'home' && !didShowHomeBloodPressureGuide) {
      setShowHomeBloodPressureGuide(true);
      return;
    }

    if (view !== 'home') {
      setShowHomeBloodPressureGuide(false);
    }
  }, [didShowHomeBloodPressureGuide, view]);

  const openHero = (key: HeroCard['key']) => {
    if (key === 'heart') {
      openHeartMeasureFlow('home');
      return;
    }

    if (key === 'pressure') {
      setBpEmptyGuideDismissed(false);
      setView('bpOverview');
      return;
    }

    if (key === 'sugar') {
      setBsEmptyGuideDismissed(false);
      setView('bsOverview');
      return;
    }

    setActiveSheet('sugar');
  };

  const openQuickItem = (value: Extract<Sheet, 'weight' | 'hydrate' | 'steps'>) => {
    if (value === 'weight') {
      setWeightEmptyGuideDismissed(false);
      setView('weightTracker');
      return;
    }

    if (value === 'hydrate') {
      setView('waterOverview');
      return;
    }

    if (value === 'steps') {
      setView('stepCount');
      return;
    }

    setActiveSheet(value);
  };

  const latestBpRecord = bpRecords[0] ?? null;
  const activeBpRecord =
    bpRecords.find((record) => record.id === activeBpRecordId) ?? latestBpRecord;
  const latestBsRecord = bsRecords[0] ?? null;
  const activeBsRecord =
    bsRecords.find((record) => record.id === activeBsRecordId) ?? latestBsRecord;
  const latestWeightRecord = weightRecords[0] ?? null;
  const activeWeightRecord =
    weightRecords.find((record) => record.id === activeWeightRecordId) ?? latestWeightRecord;
  const latestHeartRecord = heartRecords[0] ?? null;
  const activeHeartRecord =
    heartRecords.find((record) => record.id === activeHeartRecordId) ?? latestHeartRecord;

  const openHeartMeasureFlow = (returnView: AppView) => {
    setHeartResultReturnView(returnView);

    if (!didShowMeasureGuide) {
      setDidShowMeasureGuide(true);
      setView('measureGuide');
      return;
    }

    if (!didShowMeasurePermission) {
      setDidShowMeasurePermission(true);
      setView('measurePermission');
      return;
    }

    setView('measurePrepare');
  };

  const saveBloodPressureRecord = () => {
    if (bpRecordReturnView === 'trackerHub') {
      setTrackerPanel('bp');
    }

    const nextRecord: BloodPressureRecord = {
      id: Date.now(),
      sys: Number(bpSys) || 0,
      dia: Number(bpDia) || 0,
      pulse: Number(bpPulse) || 0,
      time: formatBloodPressureRecordTimestamp(bpRecordDate),
      note: bloodPressureSummary(Number(bpSys) || 0, Number(bpDia) || 0),
    };

    setBpRecords((current) => [nextRecord, ...current]);
    setActiveBpRecordId(nextRecord.id);
    setBpReportFromHistory(false);
    playCompletionEffect('bp', () => setView('bpReport'));
  };

  const saveBloodSugarRecord = () => {
    if (bsRecordReturnView === 'trackerHub') {
      setTrackerPanel('bs');
    }

    const nextUnit = Number(bsUnit.toFixed(1));
    const nextRecord: BloodSugarRecord = {
      id: Date.now(),
      unit: nextUnit,
      state: bloodSugarState(nextUnit, bsType),
      type: bsType,
      time: 'Dec 11,2024 10:24',
    };

    setBsRecords((current) => [nextRecord, ...current]);
    setActiveBsRecordId(nextRecord.id);
    setBsReportFromHistory(false);
    playCompletionEffect('bs', () => setView('bsReport'));
  };

  const addWaterRecord = (amount: number) => {
    const nextRecord: WaterRecord = {
      id: Date.now() + amount,
      time: `2024-12-11 ${String(8 + (waterRecords.length % 10)).padStart(2, '0')}:00`,
      incrementValue: String(amount),
    };

    setWaterRecords((current) => [nextRecord, ...current]);
    setSelectedWaterRecordIds([]);
  };

  const waterTotal = waterRecords.reduce((sum, record) => sum + Number(record.incrementValue || 0), 0);

  const saveWeightRecord = () => {
    if (weightRecordReturnView === 'trackerHub') {
      setTrackerPanel('weight');
    }

    const nextWeight = Number(weightValue) || 0;
    const nextHeight = Number(weightHeight) || 0;
    const nextBmi = nextHeight > 0 ? nextWeight / ((nextHeight / 100) * (nextHeight / 100)) : 0;
    const nextRecord: WeightRecord = {
      id: Date.now(),
      weight: nextWeight,
      height: nextHeight,
      bmi: Number(nextBmi.toFixed(1)),
      time: formatWeightRecordTimestamp(weightRecordDate),
      status: weightBmiStatus(nextBmi),
      note: weightNote,
    };

    setWeightRecords((current) => [nextRecord, ...current]);
    setActiveWeightRecordId(nextRecord.id);
    setWeightReportFromHistory(false);
    playCompletionEffect('weight', () => setView('weightReport'));
  };

  const finishHeartMeasurement = () => {
    const nextRecord: HeartRecord = {
      id: Date.now(),
      heartRate: 77,
      stress: 40,
      time: 'Dec 12,2024 10:01',
    };

    setHeartRecords((current) => [nextRecord, ...current]);
    setActiveHeartRecordId(nextRecord.id);
    setHeartResultReturnView('home');
    setView('measureResult');
  };

  const startLaunchMeasurementFlow = () => {
    setLaunchProfileSheetOpen(false);
    setHeartResultReturnView('home');
    setDidShowMeasureGuide(true);
    setDidShowMeasurePermission(false);
    setView('measureGuide');
  };

  const skipLaunchProfile = () => {
    setLaunchProfileSheetOpen(false);
    setLaunchProfileKeyboardOpen(false);
    startLaunchMeasurementFlow();
  };

  const playCompletionEffect = (target: CompletionEffectTarget, onComplete: () => void) => {
  setCompletionEffectTarget(target);
  window.setTimeout(() => {
    setCompletionEffectTarget(null);
    onComplete();
  }, 980);
};

const primaryTab = view === 'trackerHub' ? 'tracker' : view === 'infoHub' ? 'info' : view === 'settingsHub' ? 'settings' : 'home';
  const showPrimaryNav = view === 'home' || view === 'trackerHub' || view === 'infoHub' || view === 'settingsHub';
  const closeDeleteConfirm = () => setDeleteConfirmTarget(null);

  const confirmDeleteResultRecord = () => {
    if (deleteConfirmTarget === 'heart' && activeHeartRecord) {
      setHeartRecords((current) => current.filter((record) => record.id !== activeHeartRecord.id));
      setActiveHeartRecordId(null);
      setDeleteConfirmTarget(null);
      setView('heartHistory');
      return;
    }

    if (deleteConfirmTarget === 'bp' && activeBpRecord) {
      setBpRecords((current) => current.filter((record) => record.id !== activeBpRecord.id));
      setActiveBpRecordId(null);
      setBpReportFromHistory(false);
      setDeleteConfirmTarget(null);
      if (bpRecordReturnView === 'trackerHub') {
        setTrackerPanel('bp');
        setView('trackerHub');
      } else {
        setView('bpHistory');
      }
      return;
    }

    if (deleteConfirmTarget === 'bs' && activeBsRecord) {
      setBsRecords((current) => current.filter((record) => record.id !== activeBsRecord.id));
      setActiveBsRecordId(null);
      setBsReportFromHistory(false);
      setDeleteConfirmTarget(null);
      if (bsRecordReturnView === 'trackerHub') {
        setTrackerPanel('bs');
        setView('trackerHub');
      } else {
        setView('bsHistory');
      }
      return;
    }

    if (deleteConfirmTarget === 'weight' && activeWeightRecord) {
      setWeightRecords((current) => current.filter((record) => record.id !== activeWeightRecord.id));
      setActiveWeightRecordId(null);
      setWeightReportFromHistory(false);
      setDeleteConfirmTarget(null);
      if (weightRecordReturnView === 'trackerHub') {
        setTrackerPanel('weight');
        setView('trackerHub');
      } else {
        setView('weightHistory');
      }
      return;
    }

    setDeleteConfirmTarget(null);
  };

  return (
    <div className="app-shell">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[-88px] top-[-74px] h-[240px] w-[240px] rounded-full bg-[#9EE2B6]/35 blur-[64px]" />
        <div className="absolute right-[-72px] top-[120px] h-[210px] w-[210px] rounded-full bg-[#B9D8FF]/30 blur-[72px]" />
        <div className="absolute bottom-[-110px] left-[50%] h-[260px] w-[260px] -translate-x-1/2 rounded-full bg-[#CDEDD9]/38 blur-[86px]" />
      </div>
      <div className="phone-shell">
        <div className="phone-canvas">
        {view === 'launchSplash' && <LaunchSplashScreen progress={launchProgress} />}

        {view === 'launchLanguage' && (
          <LaunchLanguageScreen
            selectedLanguage={currentLanguage}
            exitSheetOpen={languageExitSheetOpen}
            onSelectLanguage={setCurrentLanguage}
            onCloseAttempt={() => setLanguageExitSheetOpen(true)}
            onDismissExitSheet={() => setLanguageExitSheetOpen(false)}
            onSave={() => {
              setLanguageExitSheetOpen(false);
              setView('launchDisclaimer');
            }}
          />
        )}

        {view === 'launchDisclaimer' && (
          <LaunchDisclaimerScreen onNext={() => setView('launchFeatureIntro')} />
        )}

        {view === 'launchFeatureIntro' && (
          <LaunchFeatureScreen
            step={1}
            title="Data Tracking and Recording"
            hero="record"
            onNext={() => setView('launchFeatureOne')}
          />
        )}

        {view === 'launchFeatureOne' && (
          <LaunchFeatureScreen
            step={2}
            title="Professional Chart Analysis"
            hero="chart"
            onNext={() => setView('launchFeatureTwo')}
          />
        )}

        {view === 'launchFeatureTwo' && (
          <LaunchFeatureScreen
            step={3}
            title="Learning About Health Knowledae"
            hero="info"
            onNext={() => setView('launchProfile')}
          />
        )}

        {view === 'launchProfile' && (
          <LaunchProfileScreen
            gender={profileGender}
            age={profileAge}
            ageKeyboardOpen={launchProfileKeyboardOpen}
            confirmOpen={launchProfileSheetOpen}
            onSelectGender={setProfileGender}
            onOpenAgeKeyboard={() => {
              setLaunchProfileKeyboardOpen(true);
              setLaunchProfileAgeDirty(false);
            }}
            onCloseAgeKeyboard={() => setLaunchProfileKeyboardOpen(false)}
            onAppendAgeDigit={(digit) =>
              setProfileAge((current) => {
                const raw = current.replace(/\D/g, '');
                const next = launchProfileAgeDirty ? `${raw}${digit}`.slice(0, 2) : digit;
                setLaunchProfileAgeDirty(true);
                return `${next} years old`;
              })
            }
            onDeleteAgeDigit={() =>
              setProfileAge((current) => {
                const raw = current.replace(/\D/g, '');
                const next = raw.slice(0, -1);
                setLaunchProfileAgeDirty(true);
                return `${next || '0'} years old`;
              })
            }
            onSkip={skipLaunchProfile}
            onDismissConfirm={() => setLaunchProfileSheetOpen(false)}
            onContinue={startLaunchMeasurementFlow}
            onConfirmSave={startLaunchMeasurementFlow}
          />
        )}

        {view === 'home' && (
          <HomeScreen
            bpGuideActive={showHomeBloodPressureGuide}
            onHeroClick={(key) => {
              if (showHomeBloodPressureGuide && key !== 'pressure') {
                return;
              }
              if (showHomeBloodPressureGuide && key === 'pressure') {
                setShowHomeBloodPressureGuide(false);
                setPendingHomeBloodPressureGuide(false);
                setDidShowHomeBloodPressureGuide(true);
              }
              openHero(key);
            }}
            onRecentClick={() => {
              if (showHomeBloodPressureGuide) {
                return;
              }
              setView('heartHistory');
            }}
            onQuickClick={(value) => {
              if (showHomeBloodPressureGuide) {
                return;
              }
              openQuickItem(value);
            }}
          />
        )}

        {view === 'trackerHub' && (
          <TrackerHubScreen
            latestHeartRecord={latestHeartRecord}
            latestBpRecord={latestBpRecord}
            bpRecords={bpRecords}
            latestBsRecord={latestBsRecord}
            bsRecords={bsRecords}
            latestWeightRecord={latestWeightRecord}
            weightRecords={weightRecords}
            waterTotal={waterTotal}
            waterGoal={waterGoal}
            onBack={() => setView('home')}
            trackerPanel={trackerPanel}
            onChangeTrackerPanel={setTrackerPanel}
            onOpenHeart={() => {
              if (latestHeartRecord) {
                setActiveHeartRecordId(latestHeartRecord.id);
              }
              setHeartResultReturnView('trackerHub');
              setView('measureResult');
            }}
            onOpenBloodPressure={() => {
              setTrackerPanel('bp');
              setBpEmptyGuideDismissed(false);
              setView('bpOverview');
            }}
            onOpenBloodPressureRecord={(id) => {
              setTrackerPanel('bp');
              setBpRecordReturnView('trackerHub');
              setActiveBpRecordId(id);
              setBpReportFromHistory(true);
              setView('bpReport');
            }}
            onAddBloodPressure={() => {
              setTrackerPanel('bp');
              setBpEmptyGuideDismissed(true);
              setTrackerBpGuideDismissed(true);
              setBpRecordReturnView('trackerHub');
              setView('bpRecord');
            }}
            onOpenBloodSugar={() => {
              setTrackerPanel('bs');
              setBsEmptyGuideDismissed(false);
              setView('bsOverview');
            }}
            onOpenBloodSugarRecord={(id) => {
              setTrackerPanel('bs');
              setBsRecordReturnView('trackerHub');
              setActiveBsRecordId(id);
              setBsReportFromHistory(true);
              setView('bsReport');
            }}
            onAddBloodSugar={() => {
              setTrackerPanel('bs');
              setBsEmptyGuideDismissed(true);
              setTrackerBsGuideDismissed(true);
              setBsRecordReturnView('trackerHub');
              setView('bsRecord');
            }}
            onOpenWeight={() => {
              setTrackerPanel('weight');
              setWeightEmptyGuideDismissed(false);
              setView('weightTracker');
            }}
            onOpenWeightRecord={(id) => {
              setTrackerPanel('weight');
              setWeightRecordReturnView('trackerHub');
              setActiveWeightRecordId(id);
              setWeightReportFromHistory(true);
              setView('weightReport');
            }}
            onAddWeight={() => {
              setTrackerPanel('weight');
              setWeightEmptyGuideDismissed(true);
              setTrackerWeightGuideDismissed(true);
              setWeightRecordReturnView('trackerHub');
              setView('weightRecord');
            }}
            onOpenWater={() => setView('waterHistory')}
            trackerBpGuideDismissed={trackerBpGuideDismissed}
            trackerBsGuideDismissed={trackerBsGuideDismissed}
            trackerWeightGuideDismissed={trackerWeightGuideDismissed}
            onOpenReminder={() => {
              setWaterReminderReturnView('trackerHub');
              setView('generalReminder');
            }}
          />
        )}

        {view === 'infoHub' && (
          <InfoHubScreen
            onBack={() => setView('home')}
            activeCategory={infoCategory}
            onChangeCategory={setInfoCategory}
            onOpenArticle={(article) => {
              setSelectedInfoArticle(article);
              setInfoReturnView('infoHub');
              setView('infoDetail');
            }}
          />
        )}

        {view === 'infoDetail' && selectedInfoArticle && (
          <InfoDetailScreen
            article={selectedInfoArticle}
            onBack={() => setView(infoReturnView)}
          />
        )}

        {view === 'settingsHub' && (
          <SettingsHubScreen
            onBack={() => setView('home')}
            reminderEnabled={waterReminderEnabled}
            notificationsEnabled={notificationsEnabled}
            currentLanguage={currentLanguage}
            profileGender={profileGender}
            onOpenReminder={() => {
              setWaterReminderReturnView('settingsHub');
              setView('generalReminder');
            }}
            onOpenProfile={() => setView('settingsProfile')}
            onOpenLanguage={() => setView('settingsLanguage')}
            onOpenExport={() => {
              setSettingsExportType('Blood Pressure');
              setSettingsExportSheetOpen(true);
            }}
            onOpenRate={() => {
              setSettingsRateValue(1);
              setSettingsRateSheetOpen(true);
            }}
            onOpenPrivacy={() => setView('settingsPrivacy')}
            onToggleNotifications={() => setNotificationsEnabled((current) => !current)}
            rateSheetOpen={settingsRateSheetOpen}
            rateValue={settingsRateValue}
            onCloseRateSheet={() => setSettingsRateSheetOpen(false)}
            onSelectRate={setSettingsRateValue}
            onSubmitRate={() => {
              if (settingsRateValue >= 5) {
                setSettingsRateSheetOpen(false);
                window.location.href = 'https://play.google.com/store/apps/details?id=com.bloodpressure.health.monitor';
                return;
              }
              setSettingsRateSheetOpen(false);
            }}
            exportSheetOpen={settingsExportSheetOpen}
            exportType={settingsExportType}
            onCloseExportSheet={() => setSettingsExportSheetOpen(false)}
            onSelectExportType={setSettingsExportType}
            onSubmitExport={() => setSettingsExportSheetOpen(false)}
          />
        )}

        {view === 'settingsReminder' && (
          <SettingsReminderScreen
            enabled={waterReminderEnabled}
            times={waterReminderTimes}
            onBack={() => setView('settingsHub')}
            onToggle={() => setWaterReminderEnabled((current) => !current)}
            onShiftTime={(index, direction) =>
              setWaterReminderTimes((current) =>
                current.map((time, currentIndex) =>
                  currentIndex === index ? shiftClockTime(time, direction) : time,
                ),
              )
            }
          />
        )}

        {view === 'settingsProfile' && (
          <SettingsProfileScreen
            gender={profileGender}
            age={profileAge}
            heightValue={profileHeightValue}
            weightValue={profileWeightValue}
            onBack={() => setView('settingsHub')}
            onSave={() => setView('settingsHub')}
            onSelectGender={setProfileGender}
            onCycleAge={() => setProfileAge((current) => (current === '45 years old' ? '32 years old' : current === '32 years old' ? '28 years old' : '45 years old'))}
            onCycleHeight={() => setProfileHeightValue((current) => (current === '175.0cm' ? '168.0cm' : current === '168.0cm' ? '182.0cm' : '175.0cm'))}
            onCycleWeight={() => setProfileWeightValue((current) => (current === '50.0kg' ? '58.0kg' : current === '58.0kg' ? '65.0kg' : '50.0kg'))}
          />
        )}

        {view === 'settingsLanguage' && (
          <LaunchLanguageScreen
            selectedLanguage={currentLanguage}
            exitSheetOpen={false}
            onSelectLanguage={setCurrentLanguage}
            onCloseAttempt={() => undefined}
            onDismissExitSheet={() => undefined}
            onSave={() => setView('settingsHub')}
            onBack={() => setView('settingsHub')}
          />
        )}

        {view === 'settingsExport' && <SettingsExportScreen onBack={() => setView('settingsHub')} />}

        {view === 'settingsPrivacy' && <SettingsPrivacyScreen onBack={() => setView('settingsHub')} />}

        {view === 'measureGuide' && (
          <MeasureGuideScreen
            onNext={() => {
              if (!didShowMeasurePermission) {
                setDidShowMeasurePermission(true);
                setView('measurePermission');
                return;
              }
              setView('measurePrepare');
            }}
          />
        )}

        {view === 'measurePermission' && (
          <MeasurePermissionScreen
            onBack={() => setView('measureGuide')}
            onAllow={() => setView('measurePrepare')}
            onLater={() => setView(heartResultReturnView)}
            onHelp={() => setMeasureTipsSheetOpen(true)}
          />
        )}

        {view === 'measurePrepare' && (
          <MeasurePrepareScreen
            onBack={() => setView(heartResultReturnView)}
            onHelp={() => setMeasureTipsSheetOpen(true)}
          />
        )}

        {view === 'measureRunning' && (
          <MeasureRunningScreen
            progress={progress}
            heartRate={heartRate}
            stress={stress}
            onBack={() => setView(heartResultReturnView)}
            onHelp={() => setMeasureTipsSheetOpen(true)}
            onNoSignal={() => setView('measureTimeout')}
          />
        )}

        {view === 'measureResult' && (
          <MeasureResultScreen
            heartRate={activeHeartRecord?.heartRate ?? 77}
            stress={activeHeartRecord?.stress ?? 40}
            timestamp={activeHeartRecord?.time ?? '2024-12-12 10:01'}
            onBack={() => setView(heartResultReturnView)}
            onDone={() => {
              if (heartResultReturnView === 'heartHistory' && activeHeartRecord) {
                setDeleteConfirmTarget('heart');
                return;
              }
              setView(heartResultReturnView);
            }}
            onOpenArticle={(article) => {
              setSelectedInfoArticle(article);
              setInfoReturnView('measureResult');
              setView('infoDetail');
            }}
            actionLabel={heartResultReturnView === 'heartHistory' ? 'Delete' : 'Done'}
          />
        )}

        {view === 'heartHistory' && (
          <HeartHistoryScreen
            records={heartRecords}
            onBack={() => setView('home')}
            onMeasure={() => openHeartMeasureFlow('heartHistory')}
            onOpenRecord={(id) => {
              setActiveHeartRecordId(id);
              setHeartResultReturnView('heartHistory');
              setView('measureResult');
            }}
          />
        )}

        {view === 'measureTimeout' && (
          <MeasureTimeoutScreen
            onRetry={() => setView('measurePrepare')}
            onLater={() => setView('home')}
          />
        )}

        {view === 'bpOverview' && (
          <BloodPressureOverviewScreen
            latestRecord={latestBpRecord}
            records={bpRecords}
            onBack={() => setView('home')}
            onAddRecord={() => {
              setBpEmptyGuideDismissed(true);
              setBpRecordReturnView('bpOverview');
              setView('bpRecord');
            }}
            onOpenHistory={() => setView('bpHistory')}
            showEmptyGuide={bpRecords.length === 0 && !bpEmptyGuideDismissed}
            onOpenReminder={() => {
              setWaterReminderReturnView('bpOverview');
              setView('generalReminder');
            }}
            onOpenArticle={(article) => {
              setSelectedInfoArticle(article);
              setInfoReturnView('bpOverview');
              setView('infoDetail');
            }}
            onOpenLatest={() => {
              if (latestBpRecord) {
                setActiveBpRecordId(latestBpRecord.id);
                setBpReportFromHistory(false);
                setView('bpReport');
              }
            }}
            onOpenRecord={(id) => {
              setActiveBpRecordId(id);
              setBpReportFromHistory(true);
              setView('bpReport');
            }}
          />
        )}

        {view === 'bpRecord' && (
          <BloodPressureRecordScreen
            sys={bpSys}
            dia={bpDia}
            pulse={bpPulse}
            dateValue={bpRecordDate}
            onChangeSys={setBpSys}
            onChangeDia={setBpDia}
            onChangePulse={setBpPulse}
            onChangeDate={setBpRecordDate}
            onBack={() => setView(bpRecordReturnView)}
            onSave={saveBloodPressureRecord}
          />
        )}

        {view === 'bpReport' && activeBpRecord && (
          <BloodPressureReportScreen
            record={activeBpRecord}
            onBack={() => {
              if (bpReportFromHistory) {
                if (bpRecordReturnView === 'trackerHub') {
                  setTrackerPanel('bp');
                  setView('trackerHub');
                } else {
                  setView('bpHistory');
                }
                return;
              }
              if (bpRecordReturnView === 'trackerHub') {
                setTrackerPanel('bp');
              }
              setView(bpRecordReturnView);
            }}
            onDone={() => {
              if (bpReportFromHistory && activeBpRecord) {
                setDeleteConfirmTarget('bp');
                return;
              }
              if (bpRecordReturnView === 'trackerHub') {
                setTrackerPanel('bp');
              }
              setBpReportFromHistory(false);
              setView(bpRecordReturnView);
            }}
            onOpenHistory={() => setView('bpHistory')}
            onOpenArticle={(article) => {
              setSelectedInfoArticle(article);
              setInfoReturnView('bpReport');
              setView('infoDetail');
            }}
            actionLabel={bpReportFromHistory ? 'Delete' : 'Done'}
          />
        )}

        {view === 'bpHistory' && (
          <BloodPressureHistoryScreen
            records={bpRecords}
            onBack={() => setView('bpOverview')}
            onAddRecord={() => {
              setBpEmptyGuideDismissed(true);
              setBpRecordReturnView('bpOverview');
              setView('bpRecord');
            }}
            showEmptyGuide={bpRecords.length === 0 && !bpEmptyGuideDismissed}
            onOpenRecord={(id) => {
              setActiveBpRecordId(id);
              setBpReportFromHistory(true);
              setView('bpReport');
            }}
          />
        )}

        {view === 'bsOverview' && (
          <BloodSugarOverviewScreen
            latestRecord={latestBsRecord}
            records={bsRecords}
            onBack={() => setView('home')}
            onAddRecord={() => {
              setBsEmptyGuideDismissed(true);
              setBsRecordReturnView('bsOverview');
              setView('bsRecord');
            }}
            onOpenHistory={() => setView('bsHistory')}
            showEmptyGuide={bsRecords.length === 0 && !bsEmptyGuideDismissed}
            onOpenReminder={() => {
              setWaterReminderReturnView('trackerHub');
              setView('generalReminder');
            }}
            onOpenArticle={(article) => {
              setSelectedInfoArticle(article);
              setInfoReturnView('bsOverview');
              setView('infoDetail');
            }}
            onOpenLatest={() => {
              if (latestBsRecord) {
                setActiveBsRecordId(latestBsRecord.id);
                setBsReportFromHistory(false);
                setView('bsReport');
              }
            }}
            onOpenRecord={(id) => {
              setActiveBsRecordId(id);
              setBsReportFromHistory(true);
              setView('bsReport');
            }}
          />
        )}

        {view === 'bsRecord' && (
          <BloodSugarRecordScreen
            unit={bsUnit}
            type={bsType}
            onChangeUnit={setBsUnit}
            onChangeType={setBsType}
            onBack={() => setView(bsRecordReturnView)}
            onSave={saveBloodSugarRecord}
          />
        )}

        {view === 'bsReport' && activeBsRecord && (
          <BloodSugarReportScreen
            record={activeBsRecord}
            onBack={() => {
              if (bsReportFromHistory) {
                if (bsRecordReturnView === 'trackerHub') {
                  setTrackerPanel('bs');
                  setView('trackerHub');
                } else {
                  setView('bsHistory');
                }
                return;
              }
              if (bsRecordReturnView === 'trackerHub') {
                setTrackerPanel('bs');
              }
              setView(bsRecordReturnView);
            }}
            onDone={() => {
              if (bsReportFromHistory && activeBsRecord) {
                setDeleteConfirmTarget('bs');
                return;
              }
              if (bsRecordReturnView === 'trackerHub') {
                setTrackerPanel('bs');
              }
              setBsReportFromHistory(false);
              setView(bsRecordReturnView);
            }}
            onOpenHistory={() => setView('bsHistory')}
            onOpenArticle={(article) => {
              setSelectedInfoArticle(article);
              setInfoReturnView('bsReport');
              setView('infoDetail');
            }}
            actionLabel={bsReportFromHistory ? 'Delete' : 'Done'}
          />
        )}

        {view === 'bsHistory' && (
          <BloodSugarHistoryScreenV2
            records={bsRecords}
            onBack={() => setView('bsOverview')}
            onOpenRecord={(id) => {
              setActiveBsRecordId(id);
              setBsReportFromHistory(true);
              setView('bsReport');
            }}
          />
        )}

        {view === 'waterOverview' && (
          <WaterOverviewScreenV2
            total={waterTotal}
            goal={waterGoal}
            records={waterRecords}
            onBack={() => setView('home')}
            onOpenHistory={() => setView('waterHistory')}
            onOpenReminder={() => {
              if (waterGuideStep === 'alarm') {
                setWaterGuideStep('done');
              }
              setWaterReminderReturnView('waterOverview');
              setView('waterReminder');
            }}
            cupAmount={waterCupAmount}
            cupEditOpen={waterCupEditOpen}
            draftCupAmount={waterDraftCupAmount}
            goalEditOpen={waterGoalEditOpen}
            draftGoalAmount={waterDraftGoalAmount}
            onAddAmount={(amount) => {
              if (amount > 0 && waterGuideStep === 'drink') {
                setWaterGuideStep('alarm');
              }
              addWaterRecord(amount);
            }}
            onDecreaseAmount={(amount) => {
              if (waterTotal <= 0) return;
              addWaterRecord(-Math.min(amount, waterTotal));
            }}
            onEditCup={() => {
              setWaterDraftCupAmount(String(waterCupAmount));
              setWaterCupEditOpen(true);
            }}
            onEditGoal={() => {
              setWaterDraftGoalAmount(String(waterGoal));
              setWaterGoalEditOpen(true);
            }}
            onDraftCupAmountChange={setWaterDraftCupAmount}
            onDraftGoalAmountChange={setWaterDraftGoalAmount}
            onCloseCupEdit={() => setWaterCupEditOpen(false)}
            onCloseGoalEdit={() => setWaterGoalEditOpen(false)}
            onSaveCupEdit={() => {
              const nextCup = Math.max(50, Number(waterDraftCupAmount) || 200);
              setWaterCupAmount(nextCup);
              setWaterCupEditOpen(false);
            }}
            onSaveGoalEdit={() => {
              const nextGoal = Math.max(100, Number(waterDraftGoalAmount) || 2000);
              setWaterGoal(nextGoal);
              setWaterGoalEditOpen(false);
            }}
            guideStep={waterGuideStep}
          />
        )}

        {view === 'waterHistory' && (
          <WaterHistoryScreen
            records={waterRecords}
            onBack={() => setView('waterOverview')}
            selectMode={waterHistorySelectMode}
            selectedIds={selectedWaterRecordIds}
            onToggleSelectMode={() => setWaterHistorySelectMode((current) => !current)}
            onSelectAll={() => setSelectedWaterRecordIds(waterRecords.map((record) => record.id))}
            onToggleRecord={(id) =>
              setSelectedWaterRecordIds((current) =>
                current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
              )
            }
            onDeleteRecord={(id) =>
              setWaterRecords((current) => current.filter((record) => record.id !== id))
            }
            onEditRecord={(id, amount) =>
              setWaterRecords((current) =>
                current.map((record) =>
                  record.id === id ? { ...record, incrementValue: String(amount) } : record,
                ),
              )
            }
            onDeleteSelected={() => {
              setWaterRecords((current) => current.filter((record) => !selectedWaterRecordIds.includes(record.id)));
              setSelectedWaterRecordIds([]);
              setWaterHistorySelectMode(false);
            }}
          />
        )}

        {view === 'waterReminder' && (
          <WaterReminderScreenV2
            onBack={() => setView(waterReminderReturnView)}
            items={waterReminderCards}
            onToggleItem={(id) =>
              setWaterReminderCards((current) =>
                current.map((item) => (item.id === id ? { ...item, enabled: !item.enabled } : item)),
              )
            }
            onSaveItem={(nextItem) =>
              setWaterReminderCards((current) =>
                current.map((item) => (item.id === nextItem.id ? nextItem : item)),
              )
            }
            onDeleteItem={(id) =>
              setWaterReminderCards((current) => current.filter((item) => item.id !== id))
            }
          />
        )}

        {view === 'generalReminder' && (
          <GeneralReminderScreen
            enabled={waterReminderEnabled}
            entries={reminderEntries}
            onBack={() => setView(waterReminderReturnView)}
            onToggle={() => setWaterReminderEnabled((current) => !current)}
            onToggleEntry={(id) =>
              setReminderEntries((current) =>
                current.map((entry) => (entry.id === id ? { ...entry, enabled: !entry.enabled } : entry)),
              )
            }
            onDeleteEntry={(id) =>
              setReminderEntries((current) => current.filter((entry) => entry.id !== id))
            }
            onSaveEntry={(nextEntry) =>
              setReminderEntries((current) => {
                const existing = current.some((entry) => entry.id === nextEntry.id);
                if (existing) {
                  return current.map((entry) => (entry.id === nextEntry.id ? nextEntry : entry));
                }
                return [nextEntry, ...current];
              })
            }
          />
        )}

        {view === 'stepCount' && <StepCountScreen onBack={() => setView('home')} />}

        {view === 'weightTracker' && (
          <WeightTrackerScreenV2
            latestRecord={latestWeightRecord}
            records={weightRecords}
            onBack={() => setView('home')}
            onAddRecord={() => {
              setWeightEmptyGuideDismissed(true);
              setWeightRecordReturnView('weightTracker');
              setView('weightRecord');
            }}
            showEmptyGuide={weightRecords.length === 0 && !weightEmptyGuideDismissed}
            onOpenLatest={() => {
              if (latestWeightRecord) {
                setActiveWeightRecordId(latestWeightRecord.id);
                setWeightReportFromHistory(false);
                setView('weightReport');
              }
            }}
            onOpenRecord={(id) => {
              setActiveWeightRecordId(id);
              setWeightReportFromHistory(false);
              setView('weightReport');
            }}
            onOpenHistory={() => setView('weightHistory')}
            onOpenReminder={() => {
              setWaterReminderReturnView('weightTracker');
              setView('generalReminder');
            }}
          />
        )}

        {view === 'weightHistory' && (
          <WeightHistoryScreenV2
            records={weightRecords}
            onBack={() => setView(weightRecordReturnView)}
            onOpenRecord={(id) => {
              setActiveWeightRecordId(id);
              setWeightReportFromHistory(true);
              setView('weightReport');
            }}
          />
        )}

        {view === 'weightRecord' && (
          <WeightRecordScreenV2
            weight={weightValue}
            height={weightHeight}
            note={weightNote}
            dateValue={weightRecordDate}
            noteSheetOpen={weightNoteSheetOpen}
            onChangeWeight={setWeightValue}
            onChangeHeight={setWeightHeight}
            onChangeDate={setWeightRecordDate}
            onOpenNoteSheet={() => setWeightNoteSheetOpen(true)}
            onCloseNoteSheet={() => setWeightNoteSheetOpen(false)}
            onSelectNote={(note) => {
              setWeightNote(note);
              setWeightNoteSheetOpen(false);
            }}
            onBack={() => setView(weightRecordReturnView)}
            onSave={saveWeightRecord}
          />
        )}

        {view === 'weightReport' && activeWeightRecord && (
          <WeightReportScreenV3
            record={activeWeightRecord}
            onBack={() => {
              if (weightReportFromHistory) {
                if (weightRecordReturnView === 'trackerHub') {
                  setTrackerPanel('weight');
                  setView('trackerHub');
                } else {
                  setView('weightHistory');
                }
                return;
              }
              if (weightRecordReturnView === 'trackerHub') {
                setTrackerPanel('weight');
              }
              setView(weightRecordReturnView);
            }}
            onDone={() => {
              if (weightReportFromHistory && activeWeightRecord) {
                setDeleteConfirmTarget('weight');
                return;
              }
              if (weightRecordReturnView === 'trackerHub') {
                setTrackerPanel('weight');
              }
              setWeightReportFromHistory(false);
              setView(weightRecordReturnView);
            }}
            onOpenHistory={() => setView('weightHistory')}
            onAddRecord={() => setView('weightRecord')}
            actionLabel={weightReportFromHistory ? 'Delete' : 'Done'}
            onOpenReminder={() => {
              setWaterReminderReturnView('weightReport');
              setView('generalReminder');
            }}
            onOpenArticle={(article) => {
              setSelectedInfoArticle(article);
              setInfoReturnView('weightReport');
              setView('infoDetail');
            }}
          />
        )}

        {showPrimaryNav && (
          <PrimaryBottomNav
            active={primaryTab}
            onSelect={(tab) => {
              if (tab === 'home') setView('home');
              if (tab === 'tracker') {
                setBpEmptyGuideDismissed(false);
                setBsEmptyGuideDismissed(false);
                setWeightEmptyGuideDismissed(false);
                setTrackerBpGuideDismissed(false);
                setTrackerBsGuideDismissed(false);
                setTrackerWeightGuideDismissed(false);
                setView('trackerHub');
              }
              if (tab === 'info') setView('infoHub');
              if (tab === 'settings') setView('settingsHub');
            }}
          />
        )}
      </div>

      <AnimatePresence>
        {activeSheet !== null && (
          <Overlay onClose={() => setActiveSheet(null)}>
            <SheetCard title={sheetTitle(activeSheet)} onClose={() => setActiveSheet(null)}>
              {sheetContent(activeSheet)}
            </SheetCard>
          </Overlay>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {measureTipsSheetOpen && <MeasureTipsSheet onClose={() => setMeasureTipsSheetOpen(false)} />}
      </AnimatePresence>

      <AnimatePresence>
        {measureNotificationPromptOpen && (
          <NotificationPermissionPrompt
            onLater={() => setMeasureNotificationPromptOpen(false)}
            onAllow={() => {
              setNotificationsEnabled(true);
              setMeasureNotificationPromptOpen(false);
            }}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {completionEffectTarget && <RecordSavedOverlay />}
      </AnimatePresence>

      <AnimatePresence>
        {deleteConfirmTarget !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-[150] bg-[rgba(16,24,19,0.52)] backdrop-blur-[10px]"
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 18 }}
              transition={{ duration: 0.18 }}
              className="soft-card absolute left-[18px] top-1/2 flex h-[280px] w-[324px] -translate-y-1/2 flex-col rounded-[24px] px-[18px] py-8"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="section-kicker text-center">Tips</div>
              <div className="mt-[38px] px-2 text-center text-[18px] font-medium leading-[1.5] text-[#183128]">
                Are you sure to delete the select item?
              </div>
              <div className="mt-auto flex items-center justify-between">
                <button
                  type="button"
                  onClick={closeDeleteConfirm}
                  className="h-12 w-[131px] rounded-[30px] border border-[#77B690] bg-white/80 text-[18px] font-semibold text-[#3E63B8]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={confirmDeleteResultRecord}
                  className="h-12 w-[131px] rounded-[30px] bg-[linear-gradient(135deg,#54BE7F_0%,#3E63B8_100%)] text-[18px] font-semibold text-white shadow-[0_12px_24px_rgba(79,165,111,0.28)]"
                >
                  OK
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
        </div>
      </div>
  );
}

function RecordSavedOverlay() {
  const confetti = [
    { left: '20%', top: '39%', rotate: '-18deg', color: '#8FDBFF', scale: 0.8 },
    { left: '29%', top: '33%', rotate: '28deg', color: '#6D97F0', scale: 0.9 },
    { left: '40%', top: '30%', rotate: '-32deg', color: '#B9E9FF', scale: 0.7 },
    { left: '58%', top: '31%', rotate: '16deg', color: '#EAF7FF', scale: 1 },
    { left: '67%', top: '39%', rotate: '-22deg', color: '#8FDBFF', scale: 0.78 },
    { left: '35%', top: '53%', rotate: '34deg', color: '#5B86E5', scale: 1.12 },
    { left: '63%', top: '51%', rotate: '-28deg', color: '#78D7FF', scale: 0.96 },
    { left: '50%', top: '57%', rotate: '18deg', color: '#EAF7FF', scale: 0.82 },
  ] as const;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pointer-events-none absolute inset-0 z-[160] bg-[#1E4F9A]/18"
    >
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          initial={{ scale: 0.72, opacity: 0.2 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.92, opacity: 0 }}
          transition={{ duration: 0.34, ease: 'easeOut' }}
          className="relative h-[246px] w-[246px]"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.2 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="absolute left-1/2 top-1/2 h-[214px] w-[214px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7DB8FF]"
          />
          {confetti.map((piece, index) => (
            <motion.span
              key={`${piece.left}-${piece.top}-${index}`}
              initial={{ opacity: 0, scale: 0.3, y: 8 }}
              animate={{ opacity: 1, scale: piece.scale, y: 0 }}
              exit={{ opacity: 0, scale: 0.3 }}
              transition={{ delay: 0.06 + index * 0.02, duration: 0.24, ease: 'easeOut' }}
              className="absolute block rounded-full"
              style={{
                left: piece.left,
                top: piece.top,
                width: index % 2 === 0 ? 12 : 24,
                height: index % 2 === 0 ? 12 : 8,
                backgroundColor: piece.color,
                transform: `translate(-50%, -50%) rotate(${piece.rotate})`,
              }}
            />
          ))}
          <motion.div
            initial={{ scale: 0.84, rotate: -12 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="absolute left-1/2 top-1/2 flex h-[168px] w-[168px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[linear-gradient(135deg,#8FDBFF_0%,#6D97F0_48%,#5B86E5_100%)] shadow-[0_22px_44px_rgba(91,134,229,0.36)]"
          >
            <Check className="h-[78px] w-[78px] stroke-[3.2] text-white" />
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}

function HomeScreen({
  bpGuideActive,
  onHeroClick,
  onRecentClick,
  onQuickClick,
}: {
  bpGuideActive: boolean;
  onHeroClick: (key: HeroCard['key']) => void;
  onRecentClick: () => void;
  onQuickClick: (value: Extract<Sheet, 'weight' | 'hydrate' | 'steps'>) => void;
}) {
  const heartCard = heroCards.find((card) => card.key === 'heart')!;
  const pressureCard = heroCards.find((card) => card.key === 'pressure')!;
  const sugarCard = heroCards.find((card) => card.key === 'sugar')!;
  const [quickAdPosition] = useState<'above' | 'below'>(() => (Math.random() < 0.5 ? 'above' : 'below'));

  return (
    <div className="relative h-full bg-transparent">
      <div className={`relative z-10 h-full px-[18px] pb-[112px] pt-5 ${bpGuideActive ? 'overflow-hidden' : 'overflow-y-auto'}`}>
        <StatusBar />

        <div className="mt-[18px] flex items-start justify-between gap-3 text-[#171717]">
          <div>
            <h1 className="headline-display text-[32px] font-extrabold leading-none text-[#183128]">Home</h1>
          </div>
          <button
            onClick={onRecentClick}
            className="soft-panel flex min-h-[36px] items-center gap-2 rounded-full px-3 py-2 text-[13px] font-semibold text-[#183128]"
          >
            <Clock3 className="h-4 w-4 stroke-[2.4]" />
            <span className="leading-[1.1]">Recent records</span>
          </button>
        </div>

        <div className="mt-5 space-y-4">
          <div className={bpGuideActive ? 'opacity-35' : ''}>
            <button
              onClick={() => onHeroClick(heartCard.key)}
              className="relative h-[170px] w-full overflow-hidden rounded-[30px] border border-white/70 bg-[linear-gradient(180deg,#F7FCF8_0%,#EEF8F1_100%)] px-6 pb-6 pt-4 text-left shadow-[0_16px_34px_rgba(38,62,47,0.09)]"
            >
              <div className="pointer-events-none absolute left-[-8px] top-[-18px] h-[96px] w-[96px] rounded-full bg-white/50 blur-[6px]" />
              <div className="pointer-events-none absolute right-[-16px] top-[18px] h-[88px] w-[88px] rounded-full bg-[#D6ECFB]/65 blur-[2px]" />
              <div className="pointer-events-none absolute left-[28px] top-[78px] z-10 flex items-center text-[#B7D4C3]/80">
                <span className="h-[2px] w-[58px] rounded-full bg-current" />
                <span className="ml-[42px] h-[2px] w-[74px] rounded-full bg-current" />
              </div>
              <div className="pointer-events-none absolute left-[82px] top-[68px] z-20 flex scale-[1.05] justify-center text-[#6C9FD1] drop-shadow-[0_2px_8px_rgba(108,159,209,0.35)]">
                <MiniPulse />
              </div>
              <div className="absolute right-[24px] top-[28px] z-20 grid h-[106px] w-[148px] place-items-center scale-[1.08]">{heartCard.art}</div>
              <div className="absolute bottom-[22px] left-[28px] z-20 max-w-[176px]">
                <div className="mb-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#89A79A]">Daily check</div>
                <div className={`text-[29px] font-extrabold leading-none tracking-[-0.05em] ${heartCard.titleClass}`}>{heartCard.title}</div>
              </div>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => onHeroClick(sugarCard.key)}
              className={`flex h-[186px] flex-col items-center rounded-[26px] border border-white/70 bg-[linear-gradient(180deg,#FFF5F0_0%,#FDE7E0_100%)] px-4 pb-6 pt-5 text-center shadow-[0_16px_30px_rgba(85,56,45,0.08)] ${bpGuideActive ? 'opacity-35' : ''}`}
            >
              <div className="grid h-[92px] place-items-center">{sugarCard.art}</div>
              <div className={`mt-auto text-[26px] font-extrabold leading-[0.98] tracking-[-0.05em] ${sugarCard.titleClass}`}>{sugarCard.title}</div>
            </button>

            <div className={bpGuideActive ? 'relative z-40 rounded-[28px] bg-white p-1 shadow-[0_18px_34px_rgba(0,0,0,0.20)] ring-2 ring-white' : ''}>
              <button
                onClick={() => onHeroClick(pressureCard.key)}
                className="flex h-[186px] w-full flex-col items-center rounded-[26px] border border-white/70 bg-[linear-gradient(180deg,#EDF5FF_0%,#DCEBFB_100%)] px-4 pb-6 pt-5 text-center shadow-[0_16px_30px_rgba(47,68,102,0.08)]"
              >
                <div className="grid h-[92px] place-items-center">{pressureCard.art}</div>
                <div className={`mt-auto text-[26px] font-extrabold leading-[0.98] tracking-[-0.05em] ${pressureCard.titleClass}`}>{pressureCard.title}</div>
              </button>
            </div>
          </div>
        </div>

        <div className={bpGuideActive ? 'opacity-35' : ''}>
          <div className="mt-4 space-y-3">
            {quickAdPosition === 'above' ? <NativeAdPlaceholder title="Sponsored" compact /> : null}

            <div className="rounded-[30px] border border-[rgba(104,135,118,0.10)] bg-[linear-gradient(180deg,rgba(255,255,255,0.74)_0%,rgba(245,250,247,0.9)_100%)] px-3 py-3 shadow-[0_12px_28px_rgba(48,77,61,0.06)]">
              <div className="grid grid-cols-3 gap-2.5">
                {quickItems.map((item) => (
                  <button
                    key={item.key}
                    onClick={() => onQuickClick(item.key)}
                    className="soft-card rounded-[20px] px-2 pb-2.5 pt-2.5 text-center"
                  >
                    <div className={`mx-auto grid h-[72px] w-[72px] place-items-center rounded-[20px] ${item.circleClass}`}>
                      {item.art}
                    </div>
                    <div className="mt-2.5 text-[14px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#171717]">
                      {item.title}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {quickAdPosition === 'below' ? <NativeAdPlaceholder title="Sponsored" compact /> : null}
          </div>
        </div>

        {bpGuideActive && (
          <>
            <div className="pointer-events-none absolute inset-0 z-20 bg-[rgba(27,33,29,0.62)]" />
            <div className="pointer-events-none absolute left-[18px] top-[520px] z-40 w-[324px] rounded-[16px] bg-[#5B86E5] px-4 py-4 text-white shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
              <div className="absolute -top-3 left-[238px] h-6 w-6 rotate-45 rounded-[6px] bg-[#5B86E5]" />
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-full bg-white/20">
                  <img src="/doctor.png" alt="Guide" className="h-12 w-12 object-cover object-top" draggable={false} />
                </div>
                <p className="text-[16px] font-semibold leading-[1.4]">Start recording your blood pressure to better track your health</p>
              </div>
            </div>
          </>
        )}

      </div>
    </div>
  );
}

function NativeAdPlaceholder({
  className = '',
  title = 'AD PLACEHOLDER',
  compact = false,
}: {
  className?: string;
  title?: string;
  compact?: boolean;
}) {
  return (
    <div className={`flex justify-center ${className}`}>
      <div
        className={`grid h-[128px] place-items-center border border-dashed border-[#C9D4CC] bg-[linear-gradient(135deg,#F7FBF8_0%,#EEF6F0_100%)] shadow-[0_4px_12px_rgba(0,0,0,0.10)] ${
          compact ? 'w-[312px] rounded-[18px]' : 'w-[340px] rounded-[8px]'
        }`}
      >
        <div className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#A3B2A7]">AD PLACEHOLDER</div>
      </div>
    </div>
  );
}


function WaterHistoryEmptyAdCard() {
  return (
    <div className="mx-auto grid h-[128px] w-[324px] place-items-center rounded-[16px] border border-dashed border-[#C9D4CC] bg-[linear-gradient(135deg,#F7FBF8_0%,#EEF6F0_100%)] shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
      <div className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#A3B2A7]">AD PLACEHOLDER</div>
    </div>
  );
}

const launchLanguages = [
  'English',
  'Deutsch',
  'Espa?ol',
  'Portugu閿歴',
  'Suomi',
  'Fran?ais',
  'Italiano',
  'Japanese',
  'Korean',
  'T鐪塺k?e',
  'Norsk',
  'Polszczyzna',
  'Dansk',
  'Svenska',
  '???????',
  'Hindi',
  'Bahasa Indonesia',
  '??????',
  'Pilipino',
];

function LaunchSplashScreen({ progress }: { progress: number }) {
  return (
    <div className="relative h-full overflow-hidden bg-white px-[18px] pt-5">
      <StatusBar />

      <div className="flex h-full flex-col items-center justify-center pb-[86px]">
        <div className="relative h-[184px] w-[212px]">
          <div className="absolute left-1/2 top-0 -translate-x-1/2">
            <HeartCardArt />
          </div>
          <div className="absolute bottom-[14px] right-[20px] scale-[0.92]">
            <PressureCardArt />
          </div>
        </div>

        <h1 className="mt-7 text-center text-[30px] font-extrabold tracking-[-0.04em] text-[#171717]">
          Blood Pressure
        </h1>

        <div className="mt-[128px] w-full rounded-[16px] bg-white/70 p-3 shadow-[0_4px_12px_rgba(0,0,0,0.10)] backdrop-blur-[8px]">
          <div className="text-[18px] font-semibold text-[#171717]">Last Measurement: Blood pressure</div>
          <div className="mt-[26px] flex items-center gap-9">
            <div className="text-right">
              <div className="text-[24px] font-semibold leading-[1.1] text-[#171717]">100</div>
              <div className="mt-0.5 text-[24px] font-semibold leading-[1.1] text-[#171717]">75</div>
              <div className="mt-1 text-[14px] font-medium text-[#B7B7B7]">mmHg</div>
            </div>
            <div className="h-[88px] w-1 rounded-full bg-[#5B86E5]" />
            <div>
              <div className="text-[18px] font-semibold text-[#171717]">Nornal</div>
              <div className="mt-2 text-[16px] font-medium text-[#171717]">Pulse:70 BPM</div>
              <div className="mt-2 text-[14px] font-medium text-[#B7B7B7]">2024-01-01 12:12</div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-[89px] left-[18px] h-3 w-[324px] overflow-hidden rounded-md bg-[#EDF5D9]">
        <motion.div
          className="h-full rounded-md bg-[#5B86E5]"
          animate={{ width: `${progress}%` }}
          transition={{ ease: 'linear', duration: 0.12 }}
        />
      </div>
    </div>
  );
}

function LaunchLanguageScreen({
  selectedLanguage,
  exitSheetOpen,
  onSelectLanguage,
  onCloseAttempt,
  onDismissExitSheet,
  onSave,
  onBack,
}: {
  selectedLanguage: string;
  exitSheetOpen: boolean;
  onSelectLanguage: (language: string) => void;
  onCloseAttempt: () => void;
  onDismissExitSheet: () => void;
  onSave: () => void;
  onBack?: () => void;
}) {
  return (
    <div className="relative h-full bg-[#F9F9F9]">
      <div className="absolute inset-x-0 top-0 z-20 bg-white px-[18px] pb-[9px] pt-5">
        <StatusBar />
        <div className="mt-[20px] flex items-center justify-between">
          <div className="flex items-center gap-3">
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="grid h-9 w-9 place-items-center rounded-full text-[#171717]"
              >
                <ArrowLeft className="h-6 w-6 stroke-[2.5]" />
              </button>
            )}
            <h1 className="text-[22px] font-extrabold tracking-[-0.03em] text-[#171717]">Language</h1>
          </div>
          <div className="flex items-center">
            <button
              type="button"
              onClick={onSave}
              className="grid h-10 w-10 place-items-center rounded-full text-[#5B86E5]"
            >
              <Check className="h-7 w-7 stroke-[3]" />
            </button>
          </div>
        </div>
      </div>

      <div className="h-full overflow-y-auto px-[18px] pb-8 pt-[126px]">
        <div className="grid grid-cols-2 gap-x-2 gap-y-4">
          {launchLanguages.map((language) => {
            const active = language === selectedLanguage;
            return (
              <button
                key={language}
                type="button"
                onClick={() => onSelectLanguage(language)}
                className={`flex h-[52px] items-center justify-between rounded-[16px] px-3 text-left shadow-[0_4px_12px_rgba(0,0,0,0.10)] ${
                  active ? 'bg-[#5B86E5] text-white' : 'bg-white text-[#171717]'
                }`}
              >
                <span className="flex-1 text-[16px] font-medium leading-6">{language}</span>
                <span
                  className={`grid h-7 w-7 place-items-center rounded-full border-[1.5px] ${
                    active ? 'border-white bg-white text-[#5B86E5]' : 'border-[#73757A] bg-transparent text-transparent'
                  }`}
                >
                  {active && <Check className="h-4 w-4 stroke-[3]" />}
                </span>
              </button>
            );
          })}
        </div>

        <NativeAdPlaceholder className="mt-6" />
      </div>

      <AnimatePresence>
        {exitSheetOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-[140] bg-black/50"
            onClick={onDismissExitSheet}
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 18 }}
              transition={{ duration: 0.18 }}
              className="absolute left-[18px] top-1/2 w-[324px] -translate-y-1/2 rounded-[16px] bg-white px-[18px] py-5"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="text-center text-[20px] font-semibold leading-7 text-[#171717]">
                Save your selected language?
              </div>
              <div className="mt-5 flex items-center justify-between">
                <button
                  type="button"
                  onClick={onDismissExitSheet}
                  className="h-12 w-[131px] rounded-[16px] border border-[#5B86E5] text-[18px] font-semibold text-[#5B86E5]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={onSave}
                  className="h-12 w-[131px] rounded-[16px] bg-[#5B86E5] text-[18px] font-semibold text-white"
                >
                  Save
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function LaunchDisclaimerScreen({ onNext }: { onNext: () => void }) {
  return (
    <div className="h-full overflow-y-auto bg-[#F9F9F9] px-[18px] pb-8 pt-5">
      <StatusBar />
      <div className="mt-[40px] flex items-center justify-between">
        <h1 className="text-[22px] font-extrabold tracking-[-0.03em] text-[#171717]">Health Disclaimer</h1>
        <button
          type="button"
          onClick={onNext}
          className="h-[40px] rounded-[16px] bg-[#5B86E5] px-4 text-[14px] font-semibold text-white"
        >
          Next
        </button>
      </div>

      <div className="mt-5 space-y-4">
        <DisclaimerCard
          title="Not a medical device"
          body="This app offers general fitness and health information and is not a substitute for professional medical advice."
        />
        <DisclaimerCard
          title="For information purpose"
          body="Consult your doctor or healthcare professional before starting any new exercise program or making dietary modifications."
        />
        <DisclaimerCard
          title="Features limit"
          body="Please note that this app does not measure blood pressure, blood sugar, but can help you make a data diary."
        />
        <NativeAdPlaceholder />
      </div>
    </div>
  );
}

function LaunchFeatureScreen({
  step,
  title,
  hero,
  onNext,
}: {
  step: 1 | 2 | 3;
  title: string;
  hero: 'record' | 'chart' | 'info';
  onNext: () => void;
}) {
  return (
    <div className="h-full overflow-y-auto bg-[#F9F9F9] px-[18px] pb-8 pt-5">
      <StatusBar />

      <div className="mt-5 flex items-center justify-between">
        <LaunchStepBars active={step} />
        <button
          type="button"
          onClick={onNext}
          className="h-[38px] rounded-[16px] bg-[#5B86E5] px-4 text-[14px] font-semibold text-white"
        >
          Next
        </button>
      </div>

      <h2 className="mt-6 text-center text-[18px] font-extrabold tracking-[-0.03em] text-[#171717]">{title}</h2>

      <div className="mt-6 flex justify-center">
        <LaunchPhoneMock hero={hero} />
      </div>

      <NativeAdPlaceholder className="mt-8" />
    </div>
  );
}

function LaunchProfileScreen({
  gender,
  age,
  ageKeyboardOpen,
  confirmOpen,
  onSelectGender,
  onOpenAgeKeyboard,
  onCloseAgeKeyboard,
  onAppendAgeDigit,
  onDeleteAgeDigit,
  onSkip,
  onDismissConfirm,
  onContinue,
  onConfirmSave,
}: {
  gender: 'Male' | 'Female';
  age: string;
  ageKeyboardOpen: boolean;
  confirmOpen: boolean;
  onSelectGender: (value: 'Male' | 'Female') => void;
  onOpenAgeKeyboard: () => void;
  onCloseAgeKeyboard: () => void;
  onAppendAgeDigit: (digit: string) => void;
  onDeleteAgeDigit: () => void;
  onSkip: () => void;
  onDismissConfirm: () => void;
  onContinue: () => void;
  onConfirmSave: () => void;
}) {
  const ageDigits = age.replace(/\D/g, '') || '0';
  return (
    <div className={`relative h-full overflow-y-auto bg-[#F9F9F9] px-[18px] pt-5 ${ageKeyboardOpen ? 'pb-[238px]' : 'pb-8'}`}>
      <StatusBar />

      <div className="mt-5 flex items-center justify-between">
        <LaunchStepBars active={4} />
        <button
          type="button"
          onClick={onSkip}
          className="h-[44px] rounded-[16px] bg-[#5B86E5] px-5 text-[16px] font-semibold text-white"
        >
          Skip
        </button>
      </div>

      <p className="mt-6 text-[18px] leading-[1.55] tracking-[-0.03em] text-[#171717]">
        We will recommend the best exercise plan based on your age.
      </p>

      <div className="mt-7 text-[22px] font-extrabold tracking-[-0.04em] text-[#171717]">What's your gender?</div>

      <div className="mt-5 flex items-start justify-center gap-7">
        <LaunchAvatarOption
          label="Male"
          active={gender === 'Male'}
          tint="male"
          onClick={() => onSelectGender('Male')}
        />
        <LaunchAvatarOption
          label="Female"
          active={gender === 'Female'}
          tint="female"
          onClick={() => onSelectGender('Female')}
        />
      </div>

      <div className="mt-7 text-[22px] font-extrabold tracking-[-0.04em] text-[#171717]">What's your Age?</div>

      <button
        type="button"
        onClick={onOpenAgeKeyboard}
        className="mt-5 flex h-[72px] w-full items-center justify-between rounded-[16px] border border-[#BDBDBD] bg-white px-5 text-left shadow-[0_4px_12px_rgba(0,0,0,0.10)]"
      >
        <span className="text-[18px] font-medium text-[#171717]">Age</span>
        <div className="flex items-center gap-3 text-[#B7B7B7]">
          <div className="flex items-center">
            <span className="text-[18px] font-medium">{age}</span>
            {ageKeyboardOpen && (
              <motion.span
                className="ml-1 inline-block h-6 w-[2px] rounded-full bg-[#5B86E5]"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
              />
            )}
          </div>
          <ChevronRight className="h-6 w-6 stroke-[2]" />
        </div>
      </button>

      <button
        type="button"
        onClick={onContinue}
        className="mt-2 w-full text-center text-[18px] font-semibold text-[#5B86E5]"
      >
        Continue
      </button>

      <NativeAdPlaceholder className="mt-5" />

      <AnimatePresence>
        {ageKeyboardOpen && (
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 30, opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-x-0 bottom-0 z-[120] rounded-t-[24px] bg-white px-4 pb-4 pt-3 shadow-[0_4px_12px_rgba(0,0,0,0.10)]"
          >
            <div className="grid grid-cols-3 gap-2.5">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'Del'].map((key) =>
                key ? (
                  <button
                    key={key}
                    type="button"
                    onClick={() => (key === 'Del' ? onDeleteAgeDigit() : onAppendAgeDigit(key))}
                    className="h-10 rounded-[14px] bg-[#F4F6F5] text-[18px] font-medium text-[#171717]"
                  >
                    {key}
                  </button>
                ) : (
                  <div key="spacer" />
                ),
              )}
            </div>
            <div className="mt-2.5 flex items-center justify-between">
              <div className="text-[14px] text-[#8F8F8F]">Age: {ageDigits} years old</div>
              <button
                type="button"
                onClick={onCloseAgeKeyboard}
                className="h-10 rounded-[16px] bg-[#5B86E5] px-5 text-[15px] font-semibold text-white"
              >
                Done
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {confirmOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-[140] bg-black/50"
            onClick={onDismissConfirm}
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 18 }}
              transition={{ duration: 0.18 }}
              className="absolute left-[18px] top-1/2 w-[324px] -translate-y-1/2 rounded-[16px] bg-white px-[18px] py-5"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="text-center text-[18px] font-semibold leading-7 text-[#171717]">Save your profile?</div>
              <div className="mt-5 flex items-center justify-between">
                <button
                  type="button"
                  onClick={onDismissConfirm}
                  className="h-12 w-[131px] rounded-[16px] border border-[#5B86E5] text-[16px] font-semibold text-[#5B86E5]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={onConfirmSave}
                  className="h-12 w-[131px] rounded-[16px] bg-[#5B86E5] text-[16px] font-semibold text-white"
                >
                  Save
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function DisclaimerCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-[16px] bg-white px-5 py-5 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
      <div className="text-[18px] font-extrabold tracking-[-0.03em] text-[#171717]">{title}</div>
      <div className="mt-2.5 text-[15px] leading-[1.45] tracking-[-0.02em] text-[#C7C7C7]">{body}</div>
    </div>
  );
}

function LaunchStepBars({ active }: { active: 1 | 2 | 3 | 4 }) {
  return (
    <div className="flex items-center gap-3">
      {[1, 2, 3, 4].map((step) => (
        <div
          key={step}
          className={`h-[10px] w-[54px] rounded-full ${
            step === active ? 'bg-[#5B86E5]' : 'bg-[#D9D9D9]'
          }`}
        />
      ))}
    </div>
  );
}

function LaunchPhoneMock({ hero }: { hero: 'record' | 'chart' | 'info' }) {
  const src =
    hero === 'record'
      ? '/launch-guides/1.png'
      : hero === 'chart'
        ? '/launch-guides/2.png'
        : '/launch-guides/3.png';

  return (
    <div className="overflow-hidden rounded-[16px]">
      <img src={src} alt="" className="h-[520px] w-[258px] object-cover object-top" draggable={false} />
    </div>
  );
}

function LaunchRecordMock() {
  return (
    <div className="h-full bg-white px-6 pt-6">
      <div className="rounded-[16px] bg-[#5B86E5] px-5 pb-6 pt-5 text-white">
        <div className="flex items-center justify-between text-[15px] font-semibold">
          <div className="flex items-center gap-2">
            <ArrowLeft className="h-5 w-5" />
            <span>Result</span>
          </div>
          <span>Done</span>
        </div>
        <div className="mt-7 grid grid-cols-3 gap-4 text-center">
          {[
            ['Health Condition', 'Normal'],
            ['Heart Rate', '77BPM'],
            ['Stress', '40%'],
          ].map(([label, value]) => (
            <div key={label}>
              <div className="text-[10px] text-white/75">{label}</div>
              <div className="mt-2 text-[16px] font-bold">{value}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="-mt-5 rounded-[16px] bg-white p-4 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
        <div className="text-[22px] font-bold text-[#171717]">Heart Rate</div>
        <div className="mt-4 flex items-center justify-between text-[14px]">
          <span className="text-[#5A6B78]">Slow</span>
          <span className="rounded-full bg-[#EEF4FF] px-3 py-1 font-semibold text-[#5B86E5]">77BPM</span>
        </div>
        <div className="mt-4 h-3 rounded-full bg-[linear-gradient(90deg,#4382F5_0%,#5CF059_46%,#F55E5E_100%)]" />
      </div>
      <div className="mt-5 rounded-[16px] bg-white p-4 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[18px] font-semibold text-[#171717]">Stress</div>
            <div className="mt-1 text-[13px] text-[#8A8A8A]">Medium</div>
          </div>
          <div className="rounded-[14px] bg-[#EEF4FF] px-4 py-2 text-[18px] font-bold text-[#5B86E5]">40%</div>
        </div>
        <div className="mt-5 text-[14px] leading-6 text-[#6B6B6B]">
          Your current stress level is within the health range, although slightly below the optimal level for promoting your body's ability to adapt.
        </div>
      </div>
    </div>
  );
}

function LaunchChartMock() {
  return (
    <div className="h-full bg-white px-6 pt-6">
      <div className="rounded-[16px] bg-[#5B86E5] px-5 pb-6 pt-5 text-white">
        <div className="flex items-center justify-between text-[15px] font-semibold">
          <div className="flex items-center gap-2">
            <ArrowLeft className="h-5 w-5" />
            <span>Result</span>
          </div>
          <span>Done</span>
        </div>
        <div className="mt-7 grid grid-cols-3 gap-4 text-center">
          {[
            ['Systolic', '100'],
            ['Diastolic', '70'],
            ['Pulse', '77'],
          ].map(([label, value]) => (
            <div key={label}>
              <div className="text-[10px] text-white/75">{label}</div>
              <div className="mt-2 text-[18px] font-bold">{value}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="-mt-5 rounded-[16px] bg-white p-4 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
        <div className="text-center text-[20px] font-bold text-[#5B86E5]">Hypotension</div>
        <div className="mt-2 text-center text-[14px] text-[#B5B5B5]">SYS &lt; 90 or DIA &lt; 60</div>
        <div className="mt-5 h-4 rounded-full bg-[linear-gradient(90deg,#4581F8_0%,#53F256_38%,#FFF144_57%,#FF9B43_77%,#FF4B43_100%)]" />
      </div>
      <div className="mt-5 rounded-[16px] bg-white p-5 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
        <div className="flex items-center justify-between">
          <div className="text-[22px] font-bold text-[#171717]">Trends</div>
          <div className="flex items-center gap-1 text-[14px] text-[#B5B5B5]">
            <span>History</span>
            <ChevronRight className="h-4 w-4" />
          </div>
        </div>
        <div className="mt-6 rounded-[16px] bg-[#FFFFFF] px-4 pb-5 pt-4">
          <div className="space-y-4">
            {[100, 90, 80, 70].map((line) => (
              <div key={line} className="flex items-center gap-4">
                <span className="w-6 text-[11px] text-[#BDBDBD]">{line}</span>
                <div className="h-px flex-1 border-t border-dashed border-[#E5E5E5]" />
              </div>
            ))}
          </div>
          <div className="-mt-[66px] flex items-end justify-center gap-8 px-8">
            {[75, 80, 84].map((low, index) => {
              const top = [85, 90, 94][index];
              return (
                <div key={index} className="flex flex-col items-center">
                  <div className="text-[10px] text-[#BDBDBD]">{top}</div>
                  <div className="mt-2 h-[86px] w-8 rounded-full bg-[#CCF6D2]">
                    <div className="mt-[20px] h-[66px] w-8 rounded-full bg-[#09D91B]" />
                  </div>
                  <div className="mt-2 text-[10px] text-[#BDBDBD]">{low}</div>
                  <div className="mt-1 text-[10px] text-[#BDBDBD]">12.20</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function LaunchInfoMock() {
  return (
    <div className="h-full bg-white px-6 pt-6">
      <div className="text-[22px] font-bold text-[#171717]">Info</div>
      <div className="mt-5 flex items-center gap-4 text-[12px] font-semibold">
        <div className="rounded-full bg-[#5B86E5] px-4 py-2 text-white">All</div>
        <div className="text-[#C6C6C6]">Heart Rate</div>
        <div className="text-[#C6C6C6]">Blood Pressure</div>
      </div>
      <div className="mt-5 space-y-4">
        {[
          'Types of Hypertension',
          'What is Blood Pressure?',
          'Home Monitoring Techniques',
        ].map((title, index) => (
          <div key={title} className="flex items-center justify-between rounded-[16px] bg-white p-4 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
            <div className="max-w-[122px] text-[16px] font-medium leading-6 text-[#171717]">{title}</div>
            <div className={`h-[86px] w-[122px] rounded-[16px] ${index === 0 ? 'bg-[#F7D7CF]' : index === 1 ? 'bg-[#D7E7F5]' : 'bg-[#E6E6E6]'}`} />
          </div>
        ))}
      </div>
      <div className="absolute bottom-[82px] left-[20px] right-[20px] rounded-[16px] bg-white p-4 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
        <div className="flex items-center gap-4">
          <div className="h-[112px] w-[128px] rounded-[16px] bg-[#F4D0C7]" />
          <div className="flex-1 text-[20px] font-medium leading-[1.45] text-[#171717]">
            Medications for Hypertension
          </div>
        </div>
      </div>
    </div>
  );
}

function LaunchAvatarOption({
  label,
  active,
  tint,
  onClick,
}: {
  label: 'Male' | 'Female';
  active: boolean;
  tint: 'male' | 'female';
  onClick: () => void;
}) {
  const src = tint === 'male' ? '/launch-guides/male.png' : '/launch-guides/female.png';
  return (
    <button type="button" onClick={onClick} className="text-center">
      <div
        className={`grid h-[128px] w-[128px] place-items-center rounded-full bg-white ${
          active ? 'ring-[3px] ring-[#5B86E5]' : ''
        }`}
      >
        <img src={src} alt={label} className="h-[92px] w-[92px] rounded-full object-cover" draggable={false} />
      </div>
      <div className={`mt-4 text-[18px] font-semibold ${active ? 'text-[#5B86E5]' : 'text-[#171717]'}`}>{label}</div>
    </button>
  );
}

function LaunchAdCard() {
  return (
    <div className="grid h-[128px] w-full place-items-center rounded-[16px] border border-dashed border-[#C9D4CC] bg-[linear-gradient(135deg,#F7FBF8_0%,#EEF6F0_100%)] shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
      <div className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#A3B2A7]">AD PLACEHOLDER</div>
    </div>
  );
}

function TrackerHubScreenLegacy({
  latestHeartRecord,
  latestBpRecord,
  latestBsRecord,
  latestWeightRecord,
  waterTotal,
  waterGoal,
  onBack,
  onChangeTrackerPanel,
  onOpenHeart,
  onOpenBloodPressure,
  onOpenBloodPressureRecord,
  onAddBloodPressure,
  onOpenBloodSugar,
  onOpenBloodSugarRecord,
  onAddBloodSugar,
  onOpenWeight,
  onOpenWeightRecord,
  onAddWeight,
  onOpenWater,
  onOpenReminder,
  trackerBpGuideDismissed,
  trackerBsGuideDismissed,
  trackerWeightGuideDismissed,
}: {
  trackerPanel: 'bp' | 'bs' | 'weight';
  latestHeartRecord: HeartRecord | null;
  latestBpRecord: BloodPressureRecord | null;
  latestBsRecord: BloodSugarRecord | null;
  latestWeightRecord: WeightRecord | null;
  waterTotal: number;
  waterGoal: number;
  onBack: () => void;
  onChangeTrackerPanel: (panel: 'bp' | 'bs' | 'weight') => void;
  onOpenHeart: () => void;
  onOpenBloodPressure: () => void;
  onOpenBloodPressureRecord: (id: number) => void;
  onAddBloodPressure: () => void;
  onOpenBloodSugar: () => void;
  onOpenBloodSugarRecord: (id: number) => void;
  onAddBloodSugar: () => void;
  onOpenWeight: () => void;
  onOpenWeightRecord: (id: number) => void;
  onAddWeight: () => void;
  onOpenWater: () => void;
  onOpenReminder: () => void;
  trackerBpGuideDismissed: boolean;
  trackerBsGuideDismissed: boolean;
  trackerWeightGuideDismissed: boolean;
}) {
  return (
    <div className="h-full overflow-y-auto bg-[#F4F6F5] px-[18px] pt-5">
      <StatusBar />
      <MeasureTopBar title="Tracker" onBack={onBack} />

      <div className="mt-4 rounded-[16px] bg-white p-4 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
        <div className="text-[18px] font-semibold text-[#171717]">Recent records</div>
        <div className="mt-3 rounded-[16px] bg-[#F7FAF8] p-4">
          <div className="health-value text-[#171717]">
            {latestBpRecord ? `${latestBpRecord.sys}/${latestBpRecord.dia}` : '--/--'}
          </div>
          <div className="mt-2 text-[13px] text-[#8B9490]">
            {latestBpRecord ? `${latestBpRecord.time} �?Pulse ${latestBpRecord.pulse}` : 'No blood pressure records yet'}
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <TrackerCard
          title="Heart Rate"
          value={latestHeartRecord ? `${latestHeartRecord.heartRate} BPM` : '-- BPM'}
          subtitle={latestHeartRecord ? `Stress ${latestHeartRecord.stress}%` : 'No history yet'}
          accent="bg-[#E9F6EF] text-[#3F9F4D]"
          onClick={onOpenHeart}
        />
        <TrackerCard
          title="Blood Pressure"
          value={latestBpRecord ? `${latestBpRecord.sys}/${latestBpRecord.dia}` : '--/--'}
          subtitle={latestBpRecord ? `Pulse ${latestBpRecord.pulse}` : 'No history yet'}
          accent="bg-[#EEF7F1] text-[#4C9B69]"
          onClick={onOpenBloodPressure}
        />
        <TrackerCard
          title="Blood Sugar"
          value={latestBsRecord ? `${latestBsRecord.unit.toFixed(1)} mmol/L` : '-- mmol/L'}
          subtitle={latestBsRecord ? latestBsRecord.state : 'No history yet'}
          accent="bg-[#F3FAF4] text-[#5D9E69]"
          onClick={onOpenBloodSugar}
        />
        <TrackerCard
          title="Weight & BMI"
          value={latestWeightRecord ? `${latestWeightRecord.weight.toFixed(1)} kg` : '-- kg'}
          subtitle={latestWeightRecord ? `BMI ${latestWeightRecord.bmi.toFixed(1)}` : 'No history yet'}
          accent="bg-[#F4F8EE] text-[#7D9E45]"
          onClick={onOpenWeight}
        />
      </div>

      <div className="soft-card mt-4 rounded-[20px] p-4">
        <div className="flex items-center justify-between">
          <div className="text-[18px] font-semibold text-[#171717]">Water</div>
          <button onClick={onOpenWater} className="text-[12px] font-semibold text-[#3E63B8]">
            View history
          </button>
        </div>
        <div className="mt-4 flex items-center gap-4 rounded-[18px] bg-[linear-gradient(180deg,#F2FAF5_0%,#EAF5EE_100%)] p-4">
          <WaterBottleArt fillPercent={Math.min(100, Math.round((waterTotal / Math.max(waterGoal, 1)) * 100))} />
          <div className="flex-1">
            <div className="health-value text-[#3E63B8]">
              {waterTotal}/{waterGoal}
            </div>
            <div className="mt-2 text-[13px] text-[#88989F]">ml today</div>
            <div className="mt-3 h-[10px] rounded-full bg-[#DDEFE3]">
              <div
                className="h-full rounded-full bg-[linear-gradient(90deg,#9CDCE0_0%,#5B86E5_100%)]"
                style={{ width: `${Math.min(100, Math.round((waterTotal / Math.max(waterGoal, 1)) * 100))}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="soft-card mt-4 rounded-[20px] p-4">
        <div className="text-[18px] font-semibold text-[#171717]">Overview</div>
        <div className="mt-4 grid grid-cols-4 gap-2">
          <MiniMetric label="HR" value={latestHeartRecord ? String(latestHeartRecord.heartRate) : '--'} />
          <MiniMetric label="BP" value={latestBpRecord ? `${latestBpRecord.sys}` : '--'} />
          <MiniMetric label="BS" value={latestBsRecord ? latestBsRecord.unit.toFixed(1) : '--'} />
          <MiniMetric label="BMI" value={latestWeightRecord ? latestWeightRecord.bmi.toFixed(1) : '--'} />
        </div>
      </div>
    </div>
  );
}

function TrackerHubScreen({
  trackerPanel,
  latestHeartRecord,
  latestBpRecord,
  bpRecords,
  latestBsRecord,
  bsRecords,
  latestWeightRecord,
  weightRecords,
  waterTotal,
  waterGoal,
  onBack,
  onChangeTrackerPanel,
  onOpenHeart,
  onOpenBloodPressure,
  onOpenBloodPressureRecord,
  onAddBloodPressure,
  onOpenBloodSugar,
  onOpenBloodSugarRecord,
  onAddBloodSugar,
  onOpenWeight,
  onOpenWeightRecord,
  onAddWeight,
  onOpenWater,
  onOpenReminder,
  trackerBpGuideDismissed,
  trackerBsGuideDismissed,
  trackerWeightGuideDismissed,
}: {
  trackerPanel: 'bp' | 'bs' | 'weight';
  latestHeartRecord: HeartRecord | null;
  latestBpRecord: BloodPressureRecord | null;
  bpRecords: BloodPressureRecord[];
  latestBsRecord: BloodSugarRecord | null;
  bsRecords: BloodSugarRecord[];
  latestWeightRecord: WeightRecord | null;
  weightRecords: WeightRecord[];
  waterTotal: number;
  waterGoal: number;
  onBack: () => void;
  onChangeTrackerPanel: (panel: 'bp' | 'bs' | 'weight') => void;
  onOpenHeart: () => void;
  onOpenBloodPressure: () => void;
  onOpenBloodPressureRecord: (id: number) => void;
  onAddBloodPressure: () => void;
  onOpenBloodSugar: () => void;
  onOpenBloodSugarRecord: (id: number) => void;
  onAddBloodSugar: () => void;
  onOpenWeight: () => void;
  onOpenWeightRecord: (id: number) => void;
  onAddWeight: () => void;
  onOpenWater: () => void;
  onOpenReminder: () => void;
  trackerBpGuideDismissed: boolean;
  trackerBsGuideDismissed: boolean;
  trackerWeightGuideDismissed: boolean;
}) {
  const [trackerMenuOpen, setTrackerMenuOpen] = useState(false);
  const [trackerSummaryIndex, setTrackerSummaryIndex] = useState(0);
  const [trackerDateModalOpen, setTrackerDateModalOpen] = useState(false);
  const [trackerSugarFilterOpen, setTrackerSugarFilterOpen] = useState(false);
  const [trackerSugarFilter, setTrackerSugarFilter] = useState('Default');
  const [trackerDateRangeLabel, setTrackerDateRangeLabel] = useState('Apr 28, 2025-Apr 28, 2026');
  const [trackerRangeStartDay, setTrackerRangeStartDay] = useState<number | null>(28);
  const [trackerRangeEndDay, setTrackerRangeEndDay] = useState<number | null>(28);
  const summaryModes = ['Latest', 'Average', '24h Average', 'Max'] as const;
  const trackerSugarFilterOptions = [
    'All',
    'Default',
    'During fasting',
    'Before eating',
    'After eating (1h)',
    'After eating (2h)',
    'Before bedtime',
    'Before workout',
    'After workout',
  ] as const;
  const trackerSummaryLabel = summaryModes[trackerSummaryIndex] ?? 'Latest';
  const bpSummary = getTrackerBloodPressureSummary(bpRecords, trackerSummaryLabel);
  const sugarSummary = getTrackerBloodSugarSummary(bsRecords, trackerSummaryLabel);
  const weightSummary = getTrackerWeightSummary(weightRecords, trackerSummaryLabel);
  const latestSys = bpSummary.sys;
  const latestDia = bpSummary.dia;
  const latestPulse = bpSummary.pulse;
  const latestStatus = bpSummary.status;
  const latestSugar = sugarSummary.unit;
  const latestSugarState = sugarSummary.state;
  const latestWeight = weightSummary.weight;
  const latestBmi = weightSummary.bmi;
  const trackerFilteredSugarRecords = (() => {
    if (trackerSugarFilter === 'All' || trackerSugarFilter === 'Default') {
      return bsRecords;
    }
    if (trackerSugarFilter === 'During fasting') {
      return bsRecords.filter((record) => record.type === 'Fasting');
    }
    if (trackerSugarFilter === 'Before eating') {
      return bsRecords.filter((record) => record.type === 'Before meal');
    }
    if (trackerSugarFilter === 'After eating (1h)' || trackerSugarFilter === 'After eating (2h)') {
      return bsRecords.filter((record) => record.type === 'After meal');
    }
    return bsRecords;
  })();
  const trackerActiveSugarRecords = trackerFilteredSugarRecords.length > 0 ? trackerFilteredSugarRecords : bsRecords;
  const trackerCurrentSugarRecord = trackerActiveSugarRecords[0] ?? latestBsRecord;
  const trackerSugarSummaryCards = [
    { label: 'Recent', value: trackerCurrentSugarRecord?.unit ?? 4.4, compact: true },
    {
      label: 'Average (3days)',
      value:
        trackerActiveSugarRecords.length > 0
          ? trackerActiveSugarRecords.slice(0, 3).reduce((sum, record) => sum + record.unit, 0) / Math.min(trackerActiveSugarRecords.length, 3)
          : trackerCurrentSugarRecord?.unit ?? 4.4,
      compact: false,
    },
    {
      label: 'Average (week)',
      value:
        trackerActiveSugarRecords.length > 0
          ? trackerActiveSugarRecords.slice(0, 7).reduce((sum, record) => sum + record.unit, 0) / Math.min(trackerActiveSugarRecords.length, 7)
          : trackerCurrentSugarRecord?.unit ?? 4.4,
      compact: false,
    },
    {
      label: 'Average (month)',
      value:
        trackerActiveSugarRecords.length > 0
          ? trackerActiveSugarRecords.slice(0, 30).reduce((sum, record) => sum + record.unit, 0) / Math.min(trackerActiveSugarRecords.length, 30)
          : trackerCurrentSugarRecord?.unit ?? 4.4,
      compact: false,
    },
  ];
  const trackerSugarChartRecords = trackerActiveSugarRecords.slice(0, 3).reverse();
  const trackerSugarDisplayRecords = trackerActiveSugarRecords.slice(0, 2);
  const trackerWeightVisibleRecords = weightRecords.slice(0, 2);
  const trackerAverageWeight =
    weightRecords.length > 0
      ? Math.round(weightRecords.reduce((sum, item) => sum + item.weight, 0) / weightRecords.length)
      : Math.round(latestWeight || 77);
  const trackerAverageBmi =
    weightRecords.length > 0
      ? Math.round(weightRecords.reduce((sum, item) => sum + item.bmi, 0) / weightRecords.length)
      : Math.round(latestBmi || 22);
  const trackerWeightValues = weightRecords.length > 0 ? weightRecords.slice(0, 3).reverse().map((item) => item.weight) : [3, 3, 9.7];
  const trackerBmiValues = weightRecords.length > 0 ? weightRecords.slice(0, 3).reverse().map((item) => Number(item.bmi.toFixed(1))) : [3, 3, 9.7];
  const trackerTitle =
    trackerPanel === 'bp' ? 'Blood Pressure' : trackerPanel === 'bs' ? 'Blood Sugar' : 'Weight & BMI';
  const trackerHeaderHeight = trackerPanel === 'bs' ? 315 : trackerPanel === 'weight' ? 194 : 243;
  const trackerAddAction =
    trackerPanel === 'bp' ? onAddBloodPressure : trackerPanel === 'bs' ? onAddBloodSugar : onAddWeight;
  const trackerHistoryAction =
    trackerPanel === 'bp' ? onOpenBloodPressure : trackerPanel === 'bs' ? onOpenBloodSugar : onOpenWeight;
  const trackerBpDisplayRecords = bpRecords.slice(0, 2);
  const trackerWeightGuideVisible = trackerPanel === 'weight' && weightRecords.length === 0 && !trackerWeightGuideDismissed;
  const trackerBpGuideVisible = trackerPanel === 'bp' && bpRecords.length === 0 && !trackerBpGuideDismissed;
  const trackerBsGuideVisible = trackerPanel === 'bs' && bsRecords.length === 0 && !trackerBsGuideDismissed;
  const canViewOlder = trackerSummaryIndex < summaryModes.length - 1;
  const canViewNewer = trackerSummaryIndex > 0;

  const openPreviousSummary = () => {
    if (!canViewNewer) {
      return;
    }
    setTrackerSummaryIndex((current) => Math.max(0, current - 1));
  };

  const openNextSummary = () => {
    if (!canViewOlder) {
      return;
    }
    setTrackerSummaryIndex((current) => Math.min(summaryModes.length - 1, current + 1));
  };
  const previewStartDay = trackerRangeStartDay ?? 28;
  const previewEndDay = trackerRangeEndDay ?? previewStartDay;
  const previewDateRangeLabel = `Apr ${previewStartDay}, 2025 - Apr ${previewEndDay}, 2026`;

  const handleTrackerRangeSelect = (day: number) => {
    if (trackerRangeStartDay === null || (trackerRangeStartDay !== null && trackerRangeEndDay !== null)) {
      setTrackerRangeStartDay(day);
      setTrackerRangeEndDay(null);
      return;
    }

    if (day < trackerRangeStartDay) {
      setTrackerRangeEndDay(trackerRangeStartDay);
      setTrackerRangeStartDay(day);
      return;
    }

    setTrackerRangeEndDay(day);
  };

  const trackerRangeMinDay =
    trackerRangeStartDay !== null && trackerRangeEndDay !== null
      ? Math.min(trackerRangeStartDay, trackerRangeEndDay)
      : trackerRangeStartDay;
  const trackerRangeMaxDay =
    trackerRangeStartDay !== null && trackerRangeEndDay !== null
      ? Math.max(trackerRangeStartDay, trackerRangeEndDay)
      : trackerRangeStartDay;

  return (
    <div className="relative h-full bg-[linear-gradient(180deg,#F6FBF8_0%,#EEF5F1_100%)]">
      <div className="absolute inset-x-0 top-0 bg-[linear-gradient(180deg,#6D97F0_0%,#5B86E5_38%,#4A73CF_100%)]" style={{ height: trackerHeaderHeight }} />

      <div className="relative z-10 h-full overflow-y-auto pb-[170px] pt-5">
        <div className="px-[18px]">
          <StatusBar light />

          <div className="mt-[26px] flex items-center justify-between text-white">
            <div className="relative flex items-center gap-2">
              <button
                onClick={() => setTrackerMenuOpen((current) => !current)}
                className="flex items-center gap-2"
              >
                <div className="text-[24px] font-semibold tracking-[-0.03em] text-white/65">{trackerTitle}</div>
                <div className="grid h-6 w-6 place-items-center rounded-full bg-white/96 shadow-[0_6px_14px_rgba(32,78,51,0.14)]">
                  <ClipboardList className="h-[13px] w-[13px] text-[#4A73CF] stroke-[2.3]" />
                </div>
              </button>
              {trackerMenuOpen && (
                <div className="absolute left-0 top-[46px] z-20 w-[238px] rounded-[16px] bg-white px-6 py-5 text-[#171717] shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
                  <button
                    onClick={() => {
                      onChangeTrackerPanel('bp');
                      setTrackerMenuOpen(false);
                    }}
                    className="block w-full text-left text-[20px] font-medium leading-[1.8]"
                  >
                    Blood Pressure
                  </button>
                  <button
                    onClick={() => {
                      onChangeTrackerPanel('bs');
                      setTrackerMenuOpen(false);
                    }}
                    className="block w-full text-left text-[20px] font-medium leading-[1.8]"
                  >
                    Blood Sugar
                  </button>
                  <button
                    onClick={() => {
                      onChangeTrackerPanel('weight');
                      setTrackerMenuOpen(false);
                    }}
                    className="block w-full text-left text-[20px] font-medium leading-[1.8]"
                  >
                    Weight & BMI
                  </button>
                </div>
              )}
            </div>
            <button className="grid h-6 w-6 place-items-center text-white/70" onClick={onOpenReminder}>
              <AlarmClock className="h-5 w-5 stroke-[2.1]" />
            </button>
          </div>

        </div>

        <div className="mt-4">
          {trackerPanel === 'bp' && (
            <>
              <div className="px-[18px] text-white">
                <div className="flex items-center justify-between">
                  <div className="text-[18px] font-semibold">Detail</div>
                  <button
                    onClick={() => setTrackerDateModalOpen(true)}
                    className="flex h-9 items-center gap-2 rounded-full bg-white/20 px-4 text-[11px] text-white"
                  >
                    <span>{trackerDateRangeLabel}</span>
                    <Filter className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="mt-5 flex items-center justify-between text-white">
                  <button
                    onClick={openPreviousSummary}
                    className={`grid h-8 w-8 place-items-center ${canViewNewer ? 'text-white' : 'text-white/35'}`}
                    disabled={!canViewNewer}
                  >
                    <ChevronLeft className="h-7 w-7" />
                  </button>
                  <div className="text-[18px] font-semibold">{trackerSummaryLabel}</div>
                  <button
                    onClick={openNextSummary}
                    className={`grid h-8 w-8 place-items-center ${canViewOlder ? 'text-white' : 'text-white/35'}`}
                    disabled={!canViewOlder}
                  >
                    <ChevronRight className="h-7 w-7" />
                  </button>
                </div>
              </div>

              <div className="mt-4 rounded-t-[24px] bg-[linear-gradient(180deg,#F8FCFA_0%,#F0F6F2_100%)] px-[18px] py-5">
                <div className="space-y-4">
                  <div className="rounded-[16px] bg-white p-4 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
                    <div className="rounded-[16px] bg-[#FBFBFB] p-4">
                      <div className="grid grid-cols-3 gap-3 text-center">
                        <div>
                          <div className="text-[14px] text-[#B7B7B7]">Systolic</div>
                          <div className="health-value mt-3 text-[#171717]">{latestSys}</div>
                          <div className="mt-3 text-[12px] text-[#BCBCBC]">mmHg</div>
                        </div>
                        <div>
                          <div className="text-[14px] text-[#B7B7B7]">Diastolic</div>
                          <div className="health-value mt-3 text-[#171717]">{latestDia}</div>
                          <div className="mt-3 text-[12px] text-[#BCBCBC]">mmHg</div>
                        </div>
                        <div>
                          <div className="text-[14px] text-[#B7B7B7]">Pulse</div>
                          <div className="health-value mt-3 text-[#171717]">{latestPulse}</div>
                          <div className="mt-3 text-[12px] text-[#BCBCBC]">BMP</div>
                        </div>
                      </div>

                      <div className="mt-6 rounded-[16px] bg-[#FBFBFB] px-4 py-5">
                        <div className="grid grid-cols-[28px_1fr] gap-3">
                          <div className="space-y-3 pt-3 text-[11px] text-[#B7B7B7]">
                            <div>100</div>
                            <div>90</div>
                            <div>80</div>
                            <div>70</div>
                          </div>
                          <div>
                            <div className="grid grid-cols-3 gap-4">
                              {[latestSys, latestDia, latestPulse].map((value, index) => {
                                const height = Math.max(42, Math.min(84, ((value - 60) / 40) * 84));
                                return (
                                  <div key={`${value}-${index}`} className="text-center">
                                    <div className="text-[12px] text-[#B7B7B7]">{Math.max(value, 90)}</div>
                                    <div className="mt-1 flex h-[96px] items-end justify-center border-t border-dashed border-[#E9E9E9] pt-2">
                                      <div className="w-6 rounded-full bg-[#08D21E]" style={{ height }} />
                                    </div>
                                    <div className="mt-1 text-[12px] text-[#B7B7B7]">75</div>
                                    <div className="mt-1 text-[12px] text-[#B7B7B7]">12.20</div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-[16px] bg-white p-4 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
                    {trackerBpDisplayRecords.length > 0 ? (
                      <div className="space-y-3">
                        {trackerBpDisplayRecords.map((record, index) => (
                          <div key={record.id}>
                            <TrackerHistoryCard
                              status={bloodPressureSummary(record.sys, record.dia)}
                              sys={record.sys}
                              dia={record.dia}
                              pulse={record.pulse}
                              tags={index === 0 ? [record.note || trackerSummaryLabel] : undefined}
                              compact={index > 0}
                              time={record.time}
                              onClick={() => onOpenBloodPressureRecord(record.id)}
                            />
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="rounded-[8px] bg-[#F7F7F7] px-4 py-6 text-center text-[13px] text-[#9A9683]">Save your first blood pressure record to start tracking.</div>
                    )}
                    <button
                      onClick={onOpenBloodPressure}
                      className="mt-4 flex h-12 w-full items-center justify-center rounded-full bg-[#EEF4FF] text-[18px] font-semibold text-[#171717]"
                    >
                      All History
                    </button>
                  </div>

                  <div className="rounded-[16px] bg-white p-4 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
                    <div className="text-[18px] font-semibold text-[#171717]">Statistics</div>
                    <div className="mt-4 flex items-center gap-4">
                      <BpDonut total={3} />
                      <div className="space-y-2 text-[12px] text-[#454545]">
                        <LegendDot color="#4285F4" label="Hypotension" />
                        <LegendDot color="#12A018" label="Normal" />
                        <LegendDot color="#F8A63A" label="Elevated" />
                        <LegendDot color="#F06D3E" label="Hypertension.Stage 1" />
                        <LegendDot color="#D95A43" label="Hypertension.Stage 2" />
                        <LegendDot color="#E22020" label="Hypertensive" />
                      </div>
                    </div>
                  </div>

                  <div className="rounded-[16px] bg-white p-4 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
                    <div className="text-[18px] font-semibold text-[#171717]">Recommended Reading</div>
                    <div className="mt-4 space-y-4">
                      <button onClick={trackerHistoryAction} className="flex w-full items-center gap-3 text-left">
                        <div className="flex-1 text-[14px] leading-[1.4] text-[#171717]">Understanding Glucose Metabolism</div>
                        <div className="h-16 w-[82px] rounded-[10px] bg-[linear-gradient(135deg,#EFD0C4_0%,#C98D76_100%)]" />
                      </button>
                      <button onClick={trackerHistoryAction} className="flex w-full items-center gap-3 text-left">
                        <div className="flex-1 text-[14px] leading-[1.4] text-[#171717]">Type 1 vs Type 2 Diabetes</div>
                        <div className="h-16 w-[82px] rounded-[10px] bg-[linear-gradient(135deg,#F8E3DA_0%,#F1B9A0_100%)]" />
                      </button>
                    </div>
                  </div>

                  <div className="rounded-[16px] bg-white p-4 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
                    <div className="flex items-start justify-between gap-3">
                      <div className="max-w-[189px]">
                        <div className="text-[18px] font-semibold text-[#171717]">Reminder</div>
                        <div className="mt-2 text-[14px] leading-[1.45] text-[#575757]">Schedule smart alarms for health</div>
                        <button
                          onClick={onOpenReminder}
                          className="mt-4 flex h-12 w-[189px] items-center justify-center gap-2 rounded-full bg-[#5B86E5] text-[18px] font-semibold text-white"
                        >
                          <span>Add Reminder</span>
                          <ChevronRight className="h-5 w-5 stroke-[2.6]" />
                        </button>
                      </div>
                      <div className="grid h-[100px] w-[100px] place-items-center rounded-full bg-[#FFF5F6]">
                        <Bell className="h-12 w-12 text-[#F08CA0]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {trackerPanel === 'bs' && (
            <>
              <div className="px-[18px] text-white">
                <div className="flex items-center justify-between">
                  <div className="text-[18px] font-semibold">Detail</div>
                  <button
                    onClick={() => setTrackerSugarFilterOpen(true)}
                    className="flex h-10 items-center gap-2 rounded-full bg-white/20 px-4 text-[14px] font-medium text-white"
                  >
                    <span>{trackerSugarFilter}</span>
                    <Filter className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-4 overflow-x-auto px-[18px] pb-1">
                <div className="flex min-w-max gap-4 pr-12">
                  {trackerSugarSummaryCards.map((card) => (
                    <div
                      key={card.label}
                      className={`rounded-[16px] bg-white px-4 pb-4 pt-3 shadow-[0_4px_12px_rgba(0,0,0,0.10)] ${card.compact ? 'w-[126px]' : 'w-[168px]'}`}
                    >
                      <div className="text-[14px] font-medium text-[#171717]">{card.label}</div>
                      <div className="mt-4 flex items-baseline gap-1">
                        <span className="health-value text-[#5B86E5]">{card.value.toFixed(1)}</span>
                        <span className="text-[12px] font-medium text-[#B6B6B6]">mmol/L</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 rounded-t-[24px] bg-[linear-gradient(180deg,#F8FCFA_0%,#F0F6F2_100%)] px-[18px] py-5">
                <div className="space-y-4">
                  <div className="rounded-[16px] bg-white p-4 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
                    <div className="rounded-[16px] bg-white px-4 pb-5 pt-6">
                      <div className="grid grid-cols-4 text-[11px] text-[#C3C3C3]">
                        <span>12</span>
                        <span />
                        <span />
                        <span className="text-right">{Math.max(...trackerActiveSugarRecords.map((record) => record.unit), 9.7).toFixed(1)}</span>
                      </div>
                      <div className="mt-4 flex h-[182px] items-end justify-around border-b border-dashed border-[#E7E7E7] px-3">
                        {trackerSugarChartRecords.map((record) => {
                          const height = Math.max(62, Math.min(142, record.unit * 14));
                          const isAlert = record.state === 'Diabetes' || record.state === 'Pre-diabetes';
                          return (
                            <div key={record.id} className="flex flex-col items-center">
                              <div className="mb-2 text-[11px] text-[#B8B8B8]">{record.unit.toFixed(1)}</div>
                              <div className={`relative w-[23px] rounded-t-full ${isAlert ? 'bg-[#FFD9CF]' : 'bg-[#D5F9D5]'}`} style={{ height }}>
                                <div className={`absolute left-1/2 top-[-10px] h-[18px] w-[18px] -translate-x-1/2 rounded-full ${isAlert ? 'bg-[#FF7A4B]' : 'bg-[#0FD52A]'}`} />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                      <div className="mt-5 flex justify-around text-[11px] text-[#BABABA]">
                        {trackerSugarChartRecords.map((record) => (
                          <span key={`tracker-chart-${record.id}`}>12.20</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="rounded-[16px] bg-white p-4 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
                    {trackerSugarDisplayRecords.length > 0 ? (
                      <div className="space-y-3">
                        {trackerSugarDisplayRecords.map((record) => (
                          <button key={record.id} onClick={() => onOpenBloodSugarRecord(record.id)} className="flex w-full items-start gap-4 text-left">
                          <div className="w-[88px] shrink-0 pt-1">
                            <div className="health-value text-[#171717]">{record.unit.toFixed(1)}</div>
                            <div className="mt-3 text-[11px] text-[#B1B1B1]">mmol/L</div>
                          </div>
                          <div className={`mt-1 h-[126px] w-1 rounded-full ${record.state === 'Normal' ? 'bg-[#13D826]' : 'bg-[#FF7A4B]'}`} />
                          <div className="min-w-0 flex-1 pt-1">
                            <div className="text-[22px] font-semibold leading-none text-[#171717]">{record.state}</div>
                            <div className="mt-5 flex items-center gap-2 text-[13px] text-[#171717]">
                              <span className="text-[22px] leading-none">{bloodSugarFilterIcon(trackerSugarFilter)}</span>
                              <span className="font-medium">{trackerSugarFilter}</span>
                            </div>
                            <div className="mt-4 text-[11px] text-[#B1B1B1]">2024-01-01 12:12</div>
                          </div>
                          <ChevronRight className="mt-10 h-6 w-6 shrink-0 text-[#BEBEBE]" />
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="rounded-[8px] bg-[#F7F7F7] px-4 py-6 text-center text-[13px] text-[#9A9683]">Save your first blood sugar record to start tracking.</div>
                    )}
                    <button onClick={onOpenBloodSugar} className="mt-5 flex h-[58px] w-full items-center justify-center rounded-full bg-[#EEF4FF] text-[18px] font-semibold text-[#171717]">
                      All History
                    </button>
                  </div>

                  <div className="rounded-[16px] bg-white p-4 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
                    <div className="text-[18px] font-semibold text-[#171717]">Statistics</div>
                    <div className="mt-4 flex items-center gap-4">
                      <BpDonut total={3} />
                      <div className="space-y-2 text-[12px] text-[#454545]">
                        <LegendDot color="#4285F4" label="Low" />
                        <LegendDot color="#12A018" label="Normal" />
                        <LegendDot color="#F8C43A" label="Pre-diabetes" />
                        <LegendDot color="#F58B61" label="Diabetes" />
                      </div>
                    </div>
                  </div>

                  <div className="rounded-[16px] bg-white p-4 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
                    <div className="text-[18px] font-semibold text-[#171717]">Recommended Reading</div>
                    <div className="mt-4 space-y-4">
                      <button onClick={trackerHistoryAction} className="flex w-full items-center gap-3 text-left">
                        <div className="flex-1 text-[14px] leading-[1.4] text-[#171717]">Understanding Glucose Metabolism</div>
                        <div className="h-16 w-[82px] rounded-[10px] bg-[linear-gradient(135deg,#EFD0C4_0%,#C98D76_100%)]" />
                      </button>
                      <button onClick={trackerHistoryAction} className="flex w-full items-center gap-3 text-left">
                        <div className="flex-1 text-[14px] leading-[1.4] text-[#171717]">Type 1 vs Type 2 Diabetes</div>
                        <div className="h-16 w-[82px] rounded-[10px] bg-[linear-gradient(135deg,#F8E3DA_0%,#F1B9A0_100%)]" />
                      </button>
                    </div>
                  </div>

                  <div className="rounded-[16px] bg-white p-4 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
                    <div className="flex items-start justify-between gap-3">
                      <div className="max-w-[189px]">
                        <div className="text-[18px] font-semibold text-[#171717]">Reminder</div>
                        <div className="mt-2 text-[14px] leading-[1.45] text-[#575757]">Schedule smart alarms for health</div>
                        <button
                          onClick={onOpenReminder}
                          className="mt-4 flex h-12 w-[189px] items-center justify-center gap-2 rounded-full bg-[#5B86E5] text-[18px] font-semibold text-white"
                        >
                          <span>Add Reminder</span>
                          <ChevronRight className="h-5 w-5 stroke-[2.6]" />
                        </button>
                      </div>
                      <div className="grid h-[100px] w-[100px] place-items-center rounded-full bg-[#FFF5F6]">
                        <Bell className="h-12 w-12 text-[#F08CA0]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {trackerPanel === 'weight' && (
            <>
              <div className="px-[18px] text-white">
                <div className="flex items-center justify-between">
                  <div className="text-[16px] font-semibold">Detail</div>
                  <button
                    onClick={() => setTrackerDateModalOpen(true)}
                    className="flex h-[36px] items-center gap-2 rounded-full bg-white/24 px-4 text-[12px] font-medium text-white backdrop-blur-[2px]"
                  >
                    <span>{trackerDateRangeLabel}</span>
                    <Filter className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-5 rounded-t-[24px] bg-[linear-gradient(180deg,#F8FCFA_0%,#F0F6F2_100%)] px-[18px] py-5">
                <div className="space-y-4">
                  <WeightOverviewMetricCard
                    title="Weight"
                    unit="kg"
                    max={weightRecords.length ? Math.round(Math.max(...weightRecords.map((item) => item.weight))) : 100}
                    min={weightRecords.length ? Math.round(Math.min(...weightRecords.map((item) => item.weight))) : 70}
                    average={trackerAverageWeight}
                    chartValues={trackerWeightValues}
                    accent="#12D438"
                  />
                  <WeightOverviewMetricCard
                    title="BMI"
                    unit="kg"
                    max={weightRecords.length ? Math.round(Math.max(...weightRecords.map((item) => item.bmi))) : 100}
                    min={weightRecords.length ? Math.round(Math.min(...weightRecords.map((item) => item.bmi))) : 70}
                    average={trackerAverageBmi}
                    chartValues={trackerBmiValues}
                    accent="#FF7A45"
                  />

                  <div className="rounded-[16px] bg-white p-4 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
                    <div className="space-y-4">
                      {trackerWeightVisibleRecords.length > 0 ? trackerWeightVisibleRecords.map((record) => (
                        <button key={record.id} onClick={() => onOpenWeightRecord(record.id)} className="block w-full text-left">
                          <WeightHistoryListCard
                            leadingValue={record.weight.toFixed(0)}
                            leadingUnit="KG"
                            title={record.status || 'Normal'}
                            subtitle={`Height:${record.height.toFixed(1)} cm`}
                            tags={[`BMI:${record.bmi.toFixed(0)}`, record.note ?? 'After Meal']}
                            time={record.time}
                            accent="#5B86E5"
                          />
                        </button>
                      )) : (
                        <div className="rounded-[8px] bg-[#F7F7F7] px-4 py-6 text-center text-[13px] text-[#9A9683]">Save your first weight record to start tracking BMI.</div>
                      )}
                    </div>
                    <button onClick={onOpenWeight} className="mt-4 flex h-11 w-full items-center justify-center rounded-full bg-[#EEF4FF] text-[15px] font-semibold text-[#171717]">
                      All History
                    </button>
                  </div>

                  <div className="rounded-[16px] bg-white p-4 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
                    <div className="text-[18px] font-semibold text-[#171717]">Statistics</div>
                    <div className="mt-4 flex items-center gap-4">
                      <BpDonut total={3} />
                      <div className="space-y-2 text-[12px] text-[#454545]">
                        <LegendDot color="#4285F4" label="Very severely underweight" />
                        <LegendDot color="#12A018" label="Severely underweight" />
                        <LegendDot color="#6FD94A" label="Underweight" />
                        <LegendDot color="#F8C43A" label="Normal" />
                        <LegendDot color="#F7A64A" label="Overweight" />
                        <LegendDot color="#F06D3E" label="Obese Class I" />
                        <LegendDot color="#E4493C" label="Obese Class II" />
                        <LegendDot color="#D93025" label="Obese Class III" />
                      </div>
                    </div>
                  </div>

                  <div className="rounded-[16px] bg-white p-4 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
                    <div className="text-[18px] font-semibold text-[#171717]">Recommended Reading</div>
                    <div className="mt-4 space-y-4">
                      <button onClick={trackerHistoryAction} className="flex w-full items-center gap-3 text-left">
                        <div className="flex-1 text-[14px] leading-[1.4] text-[#171717]">Understanding Glucose Metabolism</div>
                        <div className="h-16 w-[82px] rounded-[10px] bg-[linear-gradient(135deg,#EFD0C4_0%,#C98D76_100%)]" />
                      </button>
                      <button onClick={trackerHistoryAction} className="flex w-full items-center gap-3 text-left">
                        <div className="flex-1 text-[14px] leading-[1.4] text-[#171717]">Type 1 vs Type 2 Diabetes</div>
                        <div className="h-16 w-[82px] rounded-[10px] bg-[linear-gradient(135deg,#F8E3DA_0%,#F1B9A0_100%)]" />
                      </button>
                    </div>
                  </div>

                  <div className="rounded-[16px] bg-white p-4 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
                    <div className="flex items-start justify-between gap-3">
                      <div className="max-w-[189px]">
                        <div className="text-[18px] font-semibold text-[#171717]">Reminder</div>
                        <div className="mt-2 text-[14px] leading-[1.45] text-[#575757]">Schedule smart alarms for health</div>
                        <button
                          onClick={onOpenReminder}
                          className="mt-4 flex h-12 w-[189px] items-center justify-center gap-2 rounded-full bg-[#5B86E5] text-[18px] font-semibold text-white"
                        >
                          <span>Add Reminder</span>
                          <ChevronRight className="h-5 w-5 stroke-[2.6]" />
                        </button>
                      </div>
                      <div className="grid h-[100px] w-[100px] place-items-center rounded-full bg-[#FFF5F6]">
                        <Bell className="h-12 w-12 text-[#F08CA0]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {trackerDateModalOpen && (
        <div className="absolute inset-0 z-[130] bg-black/35 px-3 pt-[148px]">
          <div className="overflow-hidden rounded-[16px] bg-white shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
            <div className="border-b border-[#D7D7D7] px-6 py-5">
              <div className="text-[18px] font-medium text-[#171717]">Select dates</div>
              <div className="mt-8 text-[18px] font-medium text-[#3A3A3A]">{previewDateRangeLabel}</div>
            </div>

            <div className="max-h-[470px] overflow-y-auto px-6 pt-6">
              <div className="grid grid-cols-7 text-center text-[16px] font-medium text-[#171717]">
                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((label) => (
                  <div key={label}>{label}</div>
                ))}
              </div>

              <div className="mt-8 text-[16px] font-medium text-[#171717]">April 2026</div>

              <div className="mt-6 space-y-4">
                <div className="grid grid-cols-7 gap-0">
                  <div />
                  <div />
                  <div />
                  {[1, 2, 3, 4].map((day) => (
                    <TrackerCalendarDay
                      key={day}
                      day={day}
                      rangeMinDay={trackerRangeMinDay}
                      rangeMaxDay={trackerRangeMaxDay}
                      startDay={trackerRangeStartDay}
                      endDay={trackerRangeEndDay}
                      onSelect={handleTrackerRangeSelect}
                    />
                  ))}
                </div>
                {[
                  [5, 6, 7, 8, 9, 10, 11],
                  [12, 13, 14, 15, 16, 17, 18],
                  [19, 20, 21, 22, 23, 24, 25],
                  [26, 27, 28, 29, 30],
                ].map((week, index) => (
                  <div key={index} className="grid grid-cols-7">
                    {week.map((day) => (
                      <TrackerCalendarDay
                        key={day}
                        day={day}
                        rangeMinDay={trackerRangeMinDay}
                        rangeMaxDay={trackerRangeMaxDay}
                        startDay={trackerRangeStartDay}
                        endDay={trackerRangeEndDay}
                        onSelect={handleTrackerRangeSelect}
                      />
                    ))}
                    {week.length < 7 &&
                      Array.from({ length: 7 - week.length }).map((_, fillerIndex) => <div key={`f-${fillerIndex}`} />)}
                  </div>
                ))}
              </div>

              <div className="mt-10 text-[16px] font-medium text-[#171717]">May 2026</div>

              <div className="mt-6 space-y-4">
                <div className="grid grid-cols-7 gap-0">
                  {[1, 2].map((day) => (
                    <div key={`may-pad-${day}`} />
                  ))}
                  {[3, 4, 5, 6, 7, 8, 9].map((day) => (
                    <TrackerCalendarDay
                      key={`may-${day}`}
                      day={day}
                      rangeMinDay={null}
                      rangeMaxDay={null}
                      startDay={null}
                      endDay={null}
                      onSelect={() => {}}
                      muted
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-10 border-t border-[#D7D7D7] bg-white px-8 py-5 text-[18px] font-medium text-[#53C57B]">
              <button onClick={() => setTrackerDateModalOpen(false)}>Cancel</button>
              <button
                onClick={() => {
                  setTrackerDateRangeLabel(`Apr ${previewStartDay}, 2025-Apr ${previewEndDay}, 2026`);
                  setTrackerDateModalOpen(false);
                }}
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}

      {trackerSugarFilterOpen && (
        <div
          className="absolute inset-0 z-[130] bg-black/35"
          onClick={() => setTrackerSugarFilterOpen(false)}
        >
          <div
            className="absolute inset-x-0 bottom-0 rounded-t-[30px] bg-white px-6 pb-8 pt-6 shadow-[0_4px_12px_rgba(0,0,0,0.10)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="text-center text-[18px] font-semibold text-[#171717]">State</div>
            <div className="mt-6 space-y-1">
              {trackerSugarFilterOptions.map((option) => {
                const selected = trackerSugarFilter === option;
                return (
                  <button
                    key={option}
                    onClick={() => {
                      setTrackerSugarFilter(option);
                      setTrackerSugarFilterOpen(false);
                    }}
                    className="flex w-full items-center gap-3 border-b border-[#F0F0F0] py-4 text-left last:border-b-0"
                  >
                    <div className="grid h-9 w-9 place-items-center rounded-full bg-[#F2F7F3] text-[18px]">
                      <span className="leading-none">{bloodSugarFilterIcon(option)}</span>
                    </div>
                    <div className="flex-1 text-[18px] font-medium text-[#171717]">{option}</div>
                    <div
                      className={`grid h-6 w-6 place-items-center rounded-full border ${
                        selected ? 'border-[#5B86E5] bg-[#5B86E5]' : 'border-[#AFAFAF] bg-white'
                      }`}
                    >
                      {selected && <Check className="h-4 w-4 stroke-[3] text-white" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <div className="absolute inset-x-[18px] bottom-[92px] z-50">
        <button
          onClick={trackerAddAction}
          className="flex h-[48px] w-full items-center justify-center gap-2 rounded-[38px] bg-[#5B86E5] text-[18px] font-semibold text-white shadow-[0_4px_12px_rgba(0,0,0,0.10)]"
        >
          <Plus className="h-5 w-5" />
          <span>Add Record</span>
        </button>
      </div>

      {(trackerBpGuideVisible || trackerBsGuideVisible || trackerWeightGuideVisible) && (
        <EmptyAddRecordGuide
          message={trackerBpGuideVisible ? 'Add your first Blood Pressures data' : trackerBsGuideVisible ? 'Add your first Blood Sugar data' : 'Add your first Weight & BMI data'}
          iconSrc={trackerBpGuideVisible ? '/home-icons/blood-pressure.png' : trackerBsGuideVisible ? '/home-icons/blood-sugar.png' : '/home-icons/bmi.png'}
          bubbleBottomClass="bottom-[150px]"
        />
      )}

    </div>
  );
}

function InfoHubScreen({
  onBack,
  activeCategory,
  onChangeCategory,
  onOpenArticle,
}: {
  onBack: () => void;
  activeCategory: 'All' | InfoArticleCategory;
  onChangeCategory: (value: 'All' | InfoArticleCategory) => void;
  onOpenArticle: (article: InfoArticle) => void;
}) {
  const filteredArticles =
    activeCategory === 'All'
      ? infoArticles
      : infoArticles.filter((article) => article.category === activeCategory);
  const infoTabs = [
    { key: 'All' as const, label: 'All' },
    { key: 'Heart' as const, label: 'Heart Rate' },
    { key: 'Blood Pressure' as const, label: 'Blood Pressure' },
    { key: 'Blood Sugar' as const, label: 'Blood Sugar' },
    { key: 'Weight & BMI' as const, label: 'weight&BMI' },
  ];
  const featuredArticle = filteredArticles[0] ?? infoArticles[0];
  const articleList = filteredArticles.filter((article) => article.id !== featuredArticle.id);

  return (
    <div className="h-full overflow-y-auto bg-[linear-gradient(180deg,#F4F8FD_0%,#EEF4F8_100%)] px-[18px] pb-[108px] pt-5">
      <StatusBar />

      <div className="mt-[26px]">
        <div className="text-[32px] font-extrabold leading-none text-[#171717]">Info</div>
        <div className="mt-2 text-[13px] font-medium leading-[1.45] text-[#70849F]">Trusted reads for daily health tracking</div>
      </div>

      <div className="mt-6 flex items-center gap-3 overflow-x-auto pb-1">
        {infoTabs.map((item) => (
          <button
            key={item.key}
            onClick={() => onChangeCategory(item.key)}
            className={`flex h-[36px] shrink-0 items-center justify-center rounded-full px-4 text-[13px] font-semibold transition ${
              activeCategory === item.key
                ? 'bg-[#5B86E5] text-white shadow-[0_8px_18px_rgba(91,134,229,0.22)]'
                : 'bg-white text-[#70849F] shadow-[0_6px_16px_rgba(63,88,120,0.07)]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <InfoFeaturedArticleCard article={featuredArticle} onClick={() => onOpenArticle(featuredArticle)} />

      <NativeAdPlaceholder className="mt-5" />

      <div className="mt-5 space-y-3">
        {(articleList.length > 0 ? articleList : filteredArticles).map((article) => (
          <InfoArticleCard key={article.id} article={article} onClick={() => onOpenArticle(article)} />
        ))}
      </div>
    </div>
  );
}

type TrackerCalendarDayProps = {
  key?: string | number;
  day: number;
  rangeMinDay: number | null;
  rangeMaxDay: number | null;
  startDay: number | null;
  endDay: number | null;
  onSelect: (day: number) => void;
  muted?: boolean;
};

function TrackerCalendarDay({
  day,
  rangeMinDay,
  rangeMaxDay,
  startDay,
  endDay,
  onSelect,
  muted = false,
}: TrackerCalendarDayProps) {
  const isStart = startDay === day;
  const isEnd = endDay === day;
  const isSingle = isStart && endDay === null;
  const isEdge = isStart || isEnd || isSingle;
  const isInRange = !muted && rangeMinDay !== null && rangeMaxDay !== null && day >= rangeMinDay && day <= rangeMaxDay;

  return (
    <button
      onClick={() => !muted && onSelect(day)}
      className={`relative h-12 text-[18px] font-medium ${
        muted ? 'text-[#CFCFCF]' : isInRange ? 'bg-[#D9F4E3] text-[#171717]' : 'bg-white text-[#171717]'
      }`}
    >
      <span
        className={`relative z-10 inline-flex h-12 w-12 items-center justify-center ${
          isEdge ? 'rounded-full bg-[#53C57B] text-white' : ''
        }`}
      >
        {day}
      </span>
    </button>
  );
}

function InfoDetailScreen({
  article,
  onBack,
}: {
  article: InfoArticle;
  onBack: () => void;
}) {
  const body = infoArticleBody(article);
  const leadSection = body[0];
  const extraSections = body.slice(1);

  return (
    <div className="h-full overflow-y-auto bg-white">
      <div className="relative">
        <div className="relative h-[404px] overflow-hidden">
          <img src={article.imageSrc} alt={article.title} className="h-full w-full object-cover" draggable={false} />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.22)_0%,rgba(0,0,0,0.20)_36%,rgba(0,0,0,0.28)_100%)]" />

          <div className="absolute inset-x-0 top-0 px-[18px] pt-5 text-white">
            <StatusBar light />
            <button onClick={onBack} className="mt-10 text-white">
              <ArrowLeft className="h-8 w-8" />
            </button>
            <div className="mt-[122px] max-w-[320px] text-[26px] font-normal leading-[1.16] tracking-[-0.03em] text-white">
              {article.title}
            </div>
          </div>
        </div>

        <div className="relative z-10 -mt-[24px] rounded-t-[32px] bg-white px-[18px] pb-10 pt-0">
          <div className="rounded-[24px] bg-white px-5 pb-8 pt-10 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
            {leadSection ? (
              <div className="text-[16px] leading-[1.7] tracking-[-0.01em] text-[#171717]">{leadSection.text}</div>
            ) : null}

            {extraSections.map((section) => (
              <div key={section.title} className="mt-9">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-1 shrink-0 self-center rounded-full bg-[#DADADA]" />
                  <div className="text-[16px] font-semibold leading-[1.4] tracking-[-0.01em] text-[#171717]">{section.title}</div>
                </div>
                <div className="mt-7 text-[16px] leading-[1.7] tracking-[-0.01em] text-[#171717]">{section.text}</div>
              </div>
            ))}
          </div>

          <button
            onClick={() => window.open(article.sourceLink, '_blank', 'noopener,noreferrer')}
            className="mt-8 w-full px-5 text-left text-[16px] leading-[1.4] text-[#C9C9C9]"
          >
            {article.sourceLink}
          </button>
        </div>
      </div>
    </div>
  );
}

function SettingsHubScreen({
  onBack,
  reminderEnabled,
  notificationsEnabled,
  currentLanguage,
  profileGender,
  onOpenReminder,
  onOpenProfile,
  onOpenLanguage,
  onOpenExport,
  onOpenRate,
  onOpenPrivacy,
  onToggleNotifications,
  rateSheetOpen,
  rateValue,
  onCloseRateSheet,
  onSelectRate,
  onSubmitRate,
  exportSheetOpen,
  exportType,
  onCloseExportSheet,
  onSelectExportType,
  onSubmitExport,
}: {
  onBack: () => void;
  reminderEnabled: boolean;
  notificationsEnabled: boolean;
  currentLanguage: string;
  profileGender: 'Male' | 'Female';
  onOpenReminder: () => void;
  onOpenProfile: () => void;
  onOpenLanguage: () => void;
  onOpenExport: () => void;
  onOpenRate: () => void;
  onOpenPrivacy: () => void;
  onToggleNotifications: () => void;
  rateSheetOpen: boolean;
  rateValue: number;
  onCloseRateSheet: () => void;
  onSelectRate: (value: number) => void;
  onSubmitRate: () => void;
  exportSheetOpen: boolean;
  exportType: 'Blood Pressure' | 'Blood Sugar' | 'Heart Rate' | 'Weight & BMI';
  onCloseExportSheet: () => void;
  onSelectExportType: (value: 'Blood Pressure' | 'Blood Sugar' | 'Heart Rate' | 'Weight & BMI') => void;
  onSubmitExport: () => void;
}) {
  return (
    <div className="relative h-full overflow-y-auto bg-[#F5F5F5] px-[18px] pb-[106px] pt-5">
      <StatusBar />
      <MeasureTopBar title="Setting" onBack={onBack} />

      <div className="mt-4 space-y-4">
        <SettingsGroupCard title="General">
          <SettingsListRow
            title="Reminder"
            icon={<Bell className="h-5 w-5" />}
            suffix={reminderEnabled ? 'On' : 'Off'}
            onClick={onOpenReminder}
          />
          <SettingsListRow
            title="Profile"
            icon={<HeartPulse className="h-5 w-5" />}
            suffix={profileGender}
            onClick={onOpenProfile}
          />
        </SettingsGroupCard>

        <SettingsGroupCard title="Settings">
          <SettingsToggleRow
            title="Notification Toggle"
            icon={<Camera className="h-5 w-5" />}
            enabled={notificationsEnabled}
            onToggle={onToggleNotifications}
          />
          <SettingsListRow
            title="Language"
            icon={<BookOpenText className="h-5 w-5" />}
            suffix={currentLanguage}
            onClick={onOpenLanguage}
          />
          <SettingsListRow
            title="Export"
            icon={<ClipboardList className="h-5 w-5" />}
            onClick={onOpenExport}
          />
        </SettingsGroupCard>

          <SettingsGroupCard title="Policy">
            <SettingsListRow title="Rate Us" icon={<Check className="h-5 w-5" />} onClick={onOpenRate} />
            <SettingsListRow title="Privacy Policy" icon={<HelpCircle className="h-5 w-5" />} onClick={onOpenPrivacy} />
          </SettingsGroupCard>
        </div>

        <SettingsRateSheet
        open={rateSheetOpen}
        rating={rateValue}
        onClose={onCloseRateSheet}
          onSelectRating={onSelectRate}
          onSubmit={onSubmitRate}
        />
        <SettingsExportSheet
          open={exportSheetOpen}
          selectedType={exportType}
          onClose={onCloseExportSheet}
          onSelectType={onSelectExportType}
          onSubmit={onSubmitExport}
        />
      </div>
    );
  }

function SettingsReminderScreen({
  enabled,
  times,
  onBack,
  onToggle,
  onShiftTime,
}: {
  enabled: boolean;
  times: string[];
  onBack: () => void;
  onToggle: () => void;
  onShiftTime: (index: number, direction: 1 | -1) => void;
}) {
  return (
    <div className="h-full overflow-y-auto bg-[#F4F7F5] px-[18px] pt-5">
      <StatusBar />
      <MeasureTopBar title="Reminder" onBack={onBack} />

      <div className="mt-4 rounded-[16px] bg-white p-4 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[18px] font-semibold text-[#171717]">Daily reminders</div>
            <div className="mt-1 text-[13px] text-[#8A948E]">Use up to 8 time slots from the APK reminder flow</div>
          </div>
          <button
            onClick={onToggle}
            className={`h-8 w-14 rounded-full p-1 transition ${enabled ? 'bg-[#5B86E5]' : 'bg-[#E1E5DB]'}`}
          >
            <div className={`h-6 w-6 rounded-full bg-white transition ${enabled ? 'translate-x-6' : 'translate-x-0'}`} />
          </button>
        </div>

        <div className="mt-5 space-y-3">
          {times.map((time, index) => (
            <div key={`${time}-${index}`} className="flex items-center justify-between rounded-[16px] bg-[#F7FAF8] px-4 py-4">
              <div>
                <div className="text-[15px] font-semibold text-[#171717]">Reminder {index + 1}</div>
                <div className="mt-1 text-[12px] text-[#96A09A]">Hydrate and check your routine</div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => onShiftTime(index, -1)} className="grid h-8 w-8 place-items-center rounded-full bg-white text-[#5B86E5] shadow-[0_4px_12px_rgba(0,0,0,0.10)]">-</button>
                <div className="rounded-full bg-white px-3 py-2 text-[13px] font-semibold text-[#5B86E5] shadow-[0_4px_12px_rgba(0,0,0,0.10)]">{time}</div>
                <button onClick={() => onShiftTime(index, 1)} className="grid h-8 w-8 place-items-center rounded-full bg-white text-[#5B86E5] shadow-[0_4px_12px_rgba(0,0,0,0.10)]">+</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SettingsProfileScreen({
  gender,
  age,
  heightValue,
  weightValue,
  onBack,
  onSave,
  onSelectGender,
  onCycleAge,
  onCycleHeight,
  onCycleWeight,
}: {
  gender: 'Male' | 'Female';
  age: string;
  heightValue: string;
  weightValue: string;
  onBack: () => void;
  onSave: () => void;
  onSelectGender: (value: 'Male' | 'Female') => void;
  onCycleAge: () => void;
  onCycleHeight: () => void;
  onCycleWeight: () => void;
}) {
  return (
    <div className="h-full overflow-y-auto bg-[#F6FAF7] px-[18px] pt-5">
      <StatusBar />

      <div className="flex h-11 items-center justify-between">
        <button onClick={onBack} className="grid h-11 w-11 place-items-center text-[#171717]">
          <ArrowLeft className="h-7 w-7 stroke-[2.2]" />
        </button>
        <button
          onClick={onSave}
          className="flex h-9 min-w-[76px] items-center justify-center rounded-full bg-[#5B86E5] px-5 text-[16px] font-medium text-white"
        >
          Save
        </button>
      </div>

      <div className="pb-8">
        <div className="mt-4 max-w-[324px] text-[20px] font-medium leading-[1.4] tracking-[-0.03em] text-[#171717]">
          Tell us about yourself for personalized health tips.
        </div>

        <div className="mt-7 text-[18px] font-semibold text-[#171717]">User Info</div>

        <div className="mt-6 flex justify-center gap-12">
          <button onClick={() => onSelectGender('Male')} className="text-center">
            <ProfileAvatar gender="Male" active={gender === 'Male'} />
            <div className={`mt-2 text-[16px] font-semibold ${gender === 'Male' ? 'text-[#5B86E5]' : 'text-[#171717]'}`}>Male</div>
          </button>
          <button onClick={() => onSelectGender('Female')} className="text-center">
            <ProfileAvatar gender="Female" active={gender === 'Female'} />
            <div className={`mt-2 text-[16px] font-semibold ${gender === 'Female' ? 'text-[#5B86E5]' : 'text-[#171717]'}`}>Female</div>
          </button>
        </div>

        <div className="mt-6 space-y-5">
          <ProfileFieldRow label="Age" value={age} onClick={onCycleAge} />
          <ProfileFieldRow label="Height" value={heightValue} onClick={onCycleHeight} />
          <ProfileFieldRow label="Weight" value={weightValue} onClick={onCycleWeight} />
        </div>

        <div className="mt-6 text-[14px] leading-[1.55] text-[#C0C4C8]">
          We use this information solely to generate personalized health advice, such as calculating calories. Not used
          for amother purposes.
        </div>

        <NativeAdPlaceholder className="mt-6" />
      </div>
    </div>
  );
}

function SettingsRateSheet({
  open,
  rating,
  onClose,
  onSelectRating,
  onSubmit,
}: {
  open: boolean;
  rating: number;
  onClose: () => void;
  onSelectRating: (value: number) => void;
  onSubmit: () => void;
}) {
  const imageSrc =
    rating <= 3 ? '/rate-us/1-3-star.png' : rating === 4 ? '/rate-us/4-star.png' : '/rate-us/5-star.png';
  const title = rating <= 3 ? 'Hate it' : rating === 4 ? 'Would you mind taking a moment to rate us?' : 'Thank you!';
  const subtitle =
    rating <= 3
      ? ''
      : rating === 4
        ? 'A 5-star rating from you inspires us to serve you better.'
        : 'Rate us 5 stars on Google Play?';
  const confirmLabel = rating <= 3 ? 'Feedback' : 'OK';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 z-[140] bg-black/55"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-x-0 bottom-0 rounded-t-[28px] bg-white px-6 pb-7 pt-8 shadow-[0_4px_12px_rgba(0,0,0,0.10)]"
            onClick={(event) => event.stopPropagation()}
          >
            <img src={imageSrc} alt="" className="mx-auto h-[80px] w-[80px] object-contain" draggable={false} />

            <div className="mx-auto mt-5 max-w-[300px] text-center text-[20px] font-semibold leading-[1.2] tracking-[-0.04em] text-[#171717]">
              {title}
            </div>

            {subtitle ? (
              <div className="mx-auto mt-6 max-w-[330px] text-center text-[18px] font-medium leading-[1.45] tracking-[-0.04em] text-[#171717]">
                {subtitle}
              </div>
            ) : null}

            <div className="mt-8 flex items-center justify-center gap-7">
              {Array.from({ length: 5 }).map((_, index) => {
                const value = index + 1;
                const active = value <= rating;
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => onSelectRating(value)}
                    aria-label={`Rate ${value} star${value > 1 ? 's' : ''}`}
                    className={active ? 'text-[#FFD33D]' : 'text-[#D9D9D9]'}
                  >
                    <Star className="h-[46px] w-[46px]" fill="currentColor" strokeWidth={1.5} />
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={onClose}
                className="h-[64px] flex-1 rounded-[16px] border-2 border-[#5B86E5] text-[26px] font-semibold text-[#5B86E5]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={onSubmit}
                className="h-[64px] flex-1 rounded-[16px] bg-[#5B86E5] text-[26px] font-semibold text-white"
              >
                {confirmLabel}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
  }

function SettingsExportSheet({
  open,
  selectedType,
  onClose,
  onSelectType,
  onSubmit,
}: {
  open: boolean;
  selectedType: 'Blood Pressure' | 'Blood Sugar' | 'Heart Rate' | 'Weight & BMI';
  onClose: () => void;
  onSelectType: (value: 'Blood Pressure' | 'Blood Sugar' | 'Heart Rate' | 'Weight & BMI') => void;
  onSubmit: () => void;
}) {
  const exportTypes: Array<'Blood Pressure' | 'Blood Sugar' | 'Heart Rate' | 'Weight & BMI'> = [
    'Blood Pressure',
    'Blood Sugar',
    'Heart Rate',
    'Weight & BMI',
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 z-[140] bg-black/55"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-x-0 bottom-0 rounded-t-[28px] bg-white px-6 pb-7 pt-8 shadow-[0_4px_12px_rgba(0,0,0,0.10)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="text-center text-[30px] font-semibold leading-none tracking-[-0.04em] text-[#171717]">
              Export
            </div>

            <div className="mt-7 divide-y divide-[#EEF1EF]">
              {exportTypes.map((type) => {
                const selected = selectedType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => onSelectType(type)}
                    className="flex w-full items-center gap-4 py-5 text-left"
                  >
                    <div className="grid h-12 w-12 shrink-0 place-items-center">
                      <ReminderTypeIcon type={type} className="h-11 w-11" />
                    </div>
                    <div className="flex-1 text-[18px] font-medium tracking-[-0.02em] text-[#171717]">{type}</div>
                    <div
                      className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border-[3px] ${
                        selected ? 'border-[#5B86E5] bg-[#5B86E5] text-white' : 'border-[#8D9196] bg-white text-transparent'
                      }`}
                    >
                      <Check className="h-6 w-6" />
                    </div>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onSubmit}
              className="mt-6 flex h-[68px] w-full items-center justify-center rounded-full bg-[#5B86E5] text-[26px] font-semibold text-white"
            >
              Continue
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SettingsLanguageScreen({
  language,
  onBack,
  onSelectLanguage,
}: {
  language: string;
  onBack: () => void;
  onSelectLanguage: (value: string) => void;
}) {
  return (
    <div className="h-full overflow-y-auto bg-[#F4F7F5] px-[18px] pt-5">
      <StatusBar />
      <MeasureTopBar title="Language" onBack={onBack} />

      <div className="mt-4 rounded-[16px] bg-white p-4 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
        <div className="space-y-3">
          {(['English', 'Chinese'] as const).map((item) => (
            <div key={item}>
              <SettingsOptionRow
                title={item}
                subtitle={item === 'English' ? 'Current app language' : 'Chinese language option'}
                selected={language === item}
                onClick={() => onSelectLanguage(item)}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SettingsExportScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="h-full overflow-y-auto bg-[#F4F7F5] px-[18px] pt-5">
      <StatusBar />
      <MeasureTopBar title="Export" onBack={onBack} />

      <div className="mt-4 rounded-[16px] bg-white p-4 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
        <div className="text-[18px] font-semibold text-[#171717]">Export your data</div>
        <div className="mt-3 text-[14px] leading-[1.58] text-[#69746D]">
          Export follows the APK support pattern: gather tracker records and generate a simple summary package for sharing
          or backup.
        </div>
        <div className="mt-5 space-y-3">
          <SettingsOptionRow title="PDF Report" subtitle="Blood pressure, sugar, weight, and water summary" selected onClick={() => undefined} />
          <SettingsOptionRow title="CSV Records" subtitle="Raw record rows for external analysis" selected={false} onClick={() => undefined} />
        </div>
      </div>
    </div>
  );
}

function SettingsRateScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="h-full overflow-y-auto bg-[#F4F7F5] px-[18px] pt-5">
      <StatusBar />
      <MeasureTopBar title="Rate Us" onBack={onBack} />

      <div className="mt-4 rounded-[16px] bg-white p-4 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
        <div className="text-center">
          <div className="text-[22px] font-extrabold leading-none tracking-[-0.04em] text-[#171717]">Enjoying Blood Pressure 5?</div>
          <div className="mt-3 text-[14px] leading-[1.55] text-[#69746D]">
            This rate screen follows the APK support flow. In a real app it would open the store review sheet.
          </div>
        </div>
        <div className="mt-5 grid grid-cols-5 gap-2 text-center text-[#FFB84D]">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="rounded-[16px] bg-[#FFF7E8] py-4 text-[22px]">?</div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SettingsTermsScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="h-full overflow-y-auto bg-[#F4F7F5] px-[18px] pt-5">
      <StatusBar />
      <MeasureTopBar title="Terms" onBack={onBack} />

      <div className="mt-4 rounded-[16px] bg-white p-4 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
        <PolicyBlock
          title="Terms of Use"
          body="This product is designed for personal tracking, reminders, and educational reading. It does not replace professional medical advice, diagnosis, or treatment."
        />
      </div>
    </div>
  );
}

function SettingsPrivacyScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="h-full overflow-y-auto bg-[#F4F7F5] px-[18px] pt-5">
      <StatusBar />
      <MeasureTopBar title="Privacy Policy" onBack={onBack} />

      <div className="mt-4 space-y-4">
        <div className="rounded-[16px] bg-white p-4 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
          <PolicyBlock title="Camera" body="Used during heart rate measurement guidance and the camera-based measuring flow." />
          <PolicyBlock title="Notifications" body="Used for water, habit, and health reminder alerts configured in the app." />
        </div>

        <div className="rounded-[16px] bg-white p-4 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
          <PolicyBlock title="Privacy Policy" body="Your records are used to build reports, history lists, and trend cards inside the app session. This prototype keeps those records locally in the running page state." />
        </div>
      </div>
    </div>
  );
}


function EmptyAddRecordGuide({
  message,
  iconSrc,
  bubbleInsetClass = 'inset-x-[18px]',
  bubbleBottomClass = 'bottom-[92px]',
}: {
  message: string;
  iconSrc: string;
  bubbleInsetClass?: string;
  bubbleBottomClass?: string;
}) {
  return (
    <>
      <div className="absolute inset-0 z-30 bg-black/45" />
      <div className={`pointer-events-none absolute ${bubbleInsetClass} ${bubbleBottomClass} z-40`}>
        <div className="relative rounded-[24px] bg-white px-4 py-4 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
          <div className="flex items-center gap-3">
            <div className="grid h-[56px] w-[56px] shrink-0 place-items-center rounded-[16px] bg-[#F3F7F5]">
              <img src={iconSrc} alt="" className="h-[44px] w-[44px] object-contain" draggable={false} />
            </div>
            <p className="flex-1 text-[16px] font-semibold leading-[1.45] text-[#2A2A2A]">{message}</p>
          </div>
          <div className="absolute bottom-[-12px] left-1/2 h-0 w-0 -translate-x-1/2 border-l-[12px] border-r-[12px] border-t-[14px] border-l-transparent border-r-transparent border-t-white" />
        </div>
      </div>
    </>
  );
}

function BloodPressureOverviewScreen({
  latestRecord,
  records,
  onBack,
  onAddRecord,
  onOpenHistory,
  onOpenReminder,
  onOpenArticle,
  onOpenLatest,
  onOpenRecord,
  showEmptyGuide = true,
}: {
  latestRecord: BloodPressureRecord | null;
  records: BloodPressureRecord[];
  onBack: () => void;
  onAddRecord: () => void;
  onOpenHistory: () => void;
  onOpenReminder: () => void;
  onOpenArticle: (article: InfoArticle) => void;
  onOpenLatest: () => void;
  onOpenRecord: (id: number) => void;
  showEmptyGuide?: boolean;
}) {
  const [dateModalOpen, setDateModalOpen] = useState(false);
  const shouldShowEmptyGuide = records.length === 0 && showEmptyGuide;
  const [rangeStartDay, setRangeStartDay] = useState<number | null>(11);
  const [rangeEndDay, setRangeEndDay] = useState<number | null>(11);
  const [dateRangeLabel, setDateRangeLabel] = useState('Dec 11,2024-Dec 11,2024');
  const summaryModes = ['24h Average', 'Latest', 'Min', 'Max', 'Average'] as const;
  const [activeSummaryIndex, setActiveSummaryIndex] = useState(1);
  const currentSummaryMode = summaryModes[activeSummaryIndex] ?? 'Latest';
  const currentRecord = getBloodPressureOverviewSummary(records, currentSummaryMode);
  const displayRecords = records.slice(0, 2);
  const previewStartDay = rangeStartDay ?? 11;
  const previewEndDay = rangeEndDay ?? previewStartDay;
  const rangeMinDay = Math.min(previewStartDay, previewEndDay);
  const rangeMaxDay = Math.max(previewStartDay, previewEndDay);
  const handleRangeSelect = (day: number) => {
    if (rangeStartDay === null || (rangeStartDay !== null && rangeEndDay !== null)) {
      setRangeStartDay(day);
      setRangeEndDay(null);
      return;
    }
    if (day < rangeStartDay) {
      setRangeEndDay(rangeStartDay);
      setRangeStartDay(day);
      return;
    }
    setRangeEndDay(day);
  };

  return (
    <div className="relative h-full overflow-hidden bg-[linear-gradient(180deg,#F6FBF8_0%,#EEF5F1_100%)]">
      <div className="h-full overflow-y-auto pb-[106px]">
        <div className="bg-[linear-gradient(180deg,#6D97F0_0%,#5B86E5_34%,#4A73CF_100%)] px-[18px] pb-7 pt-5 text-white">
          <StatusBar light />
          <div className="mt-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button onClick={onBack}>
                <ArrowLeft className="h-6 w-6" />
              </button>
              <div className="text-[18px] font-semibold">Blood Pressure</div>
            </div>
            <button onClick={onOpenReminder} className="grid h-8 w-8 place-items-center">
              <AlarmClock className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <div className="text-[18px] font-semibold">Detail</div>
            <button onClick={() => setDateModalOpen(true)} className="flex h-9 items-center gap-2 rounded-full bg-white/20 px-4 text-[11px] text-white">
              <span>{dateRangeLabel}</span>
              <Filter className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-5 flex items-center justify-between text-white">
            <button
              onClick={() =>
                setActiveSummaryIndex((current) => (current - 1 + summaryModes.length) % summaryModes.length)
              }
              className="grid h-8 w-8 place-items-center text-white"
            >
              <ChevronLeft className="h-7 w-7" />
            </button>
            <div className="text-[18px] font-semibold">{currentSummaryMode}</div>
            <button
              onClick={() => setActiveSummaryIndex((current) => (current + 1) % summaryModes.length)}
              className="grid h-8 w-8 place-items-center text-white"
            >
              <ChevronRight className="h-7 w-7" />
            </button>
          </div>
        </div>

        <div className="space-y-4 bg-[linear-gradient(180deg,#F8FCFA_0%,#F0F6F2_100%)] px-[18px] py-4">
          <NativeAdPlaceholder />
          <div className="soft-card p-4">
            <div className="rounded-[16px] bg-[linear-gradient(180deg,#FCFEFD_0%,#F3F8F5_100%)] p-4">
              <div className="grid grid-cols-3 gap-3 text-center">
                <div>
                  <div className="text-[14px] text-[#B7B7B7]">Systolic</div>
                  <div className="health-value mt-3 text-[#171717]">{currentRecord?.sys ?? 77}</div>
                  <div className="mt-3 text-[12px] text-[#BCBCBC]">mmHg</div>
                </div>
                <div>
                  <div className="text-[14px] text-[#B7B7B7]">Diastolic</div>
                  <div className="health-value mt-3 text-[#171717]">{currentRecord?.dia ?? 77}</div>
                  <div className="mt-3 text-[12px] text-[#BCBCBC]">mmHg</div>
                </div>
                <div>
                  <div className="text-[14px] text-[#B7B7B7]">Pulse</div>
                  <div className="health-value mt-3 text-[#171717]">{currentRecord?.pulse ?? 77}</div>
                  <div className="mt-3 text-[12px] text-[#BCBCBC]">BMP</div>
                </div>
              </div>

              <div className="mt-6 rounded-[16px] bg-[#F7FBF8] px-4 py-5">
                <div className="grid grid-cols-[28px_1fr] gap-3">
                  <div className="space-y-3 pt-3 text-[11px] text-[#B7B7B7]">
                    <div>100</div>
                    <div>90</div>
                    <div>80</div>
                    <div>70</div>
                  </div>
                  <div>
                    <div className="grid grid-cols-3 gap-4">
                      {[currentRecord?.sys ?? 77, currentRecord?.dia ?? 77, currentRecord?.pulse ?? 77].map((value, index) => {
                        const height = Math.max(42, Math.min(84, ((value - 60) / 40) * 84));
                        return (
                          <div key={`${value}-${index}`} className="text-center">
                            <div className="text-[12px] text-[#B7B7B7]">{Math.max(value, 90)}</div>
                            <div className="mt-1 flex h-[96px] items-end justify-center border-t border-dashed border-[#E9E9E9] pt-2">
                              <div className="w-6 rounded-full bg-[linear-gradient(180deg,#76D793_0%,#49A56B_100%)]" style={{ height }} />
                            </div>
                            <div className="mt-1 text-[12px] text-[#B7B7B7]">75</div>
                            <div className="mt-1 text-[12px] text-[#B7B7B7]">12.20</div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="soft-card p-4">
            {displayRecords.length > 0 ? (
              <div className="space-y-3">
                {displayRecords.map((record, index) => (
                  <div key={record.id}>
                    <TrackerHistoryCard
                      status={bloodPressureSummary(record.sys, record.dia)}
                      sys={record.sys}
                      dia={record.dia}
                      pulse={record.pulse}
                      tags={[record.note || bloodPressureSummary(record.sys, record.dia)]}
                      compact={index > 0}
                      time={record.time}
                      onClick={() => onOpenRecord(record.id)}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-[8px] bg-[#F7F7F7] px-4 py-6 text-center text-[13px] text-[#9A9683]">Save your first blood pressure record to start tracking.</div>
            )}
            <button onClick={onOpenHistory} className="mt-4 flex h-12 w-full items-center justify-center rounded-full bg-[#EEF4FF] text-[18px] font-semibold text-[#171717]">
              All History
            </button>
          </div>

          <div className="soft-card p-4">
            <div className="text-[16px] font-semibold text-[#171717]">Statistics</div>
            <div className="mt-4 flex items-center gap-4">
              <div className="relative grid h-[110px] w-[110px] place-items-center">
                <div className="absolute inset-0 rounded-full border-[10px] border-[#E4EFE9]" />
                <div className="absolute inset-0 rounded-full border-[10px] border-transparent border-r-[#7EC69A] border-b-[#4AA76D] border-l-[#F08C65] rotate-[18deg]" />
                <div className="text-center">
                  <div className="text-[18px] font-semibold text-[#171717]">3</div>
                  <div className="text-[11px] text-[#A39A94]">In total</div>
                </div>
              </div>
              <div className="grid flex-1 gap-3 text-[14px] text-[#171717]">
                <LegendDot color="#7EC69A" label="Hypotension" />
                <LegendDot color="#4AA76D" label="Normal" />
                <LegendDot color="#FFC847" label="Elevated" />
                <LegendDot color="#FF7A45" label="Hypertension.Stage 1" />
                <LegendDot color="#FF5B4E" label="Hypertension.Stage 2" />
                <LegendDot color="#FF2222" label="Hypertensive" />
              </div>
            </div>
          </div>

          <div className="soft-card p-4">
            <div className="text-[16px] font-semibold text-[#171717]">Recommended Reading</div>
            <div className="mt-3 space-y-3">
              <button onClick={() => onOpenArticle(infoArticleLookup['bp-medications']!)} className="flex w-full items-center gap-3 text-left">
                <div className="flex-1 text-[14px] leading-[1.45] text-[#171717]">Medications for Hypertension</div>
                <div className="h-16 w-[82px] rounded-[10px] bg-[linear-gradient(135deg,#F1D0C2_0%,#CD8C75_100%)]" />
              </button>
              <button onClick={() => onOpenArticle(infoArticleLookup['bp-types']!)} className="flex w-full items-center gap-3 text-left">
                <div className="flex-1 text-[14px] leading-[1.45] text-[#171717]">Types of Hypertension</div>
                <div className="h-16 w-[82px] rounded-[10px] bg-[linear-gradient(135deg,#F8E2D6_0%,#E7B09B_100%)]" />
              </button>
            </div>
          </div>

          <div className="soft-card p-4">
            <div className="text-[16px] font-semibold text-[#171717]">Reminder</div>
            <div className="mt-3 flex items-center justify-between rounded-[16px] bg-[linear-gradient(180deg,#F6FBF8_0%,#EEF6F1_100%)] px-4 py-4">
              <div>
                <div className="text-[14px] leading-[1.55] text-[#171717]">Schedule smart alarms for health</div>
                <button onClick={onOpenReminder} className="mt-4 flex h-11 items-center gap-2 rounded-full bg-[#5B86E5] px-4 text-[14px] font-semibold text-white">
                  <span>Add Reminder</span>
                  <ChevronRight className="h-4 w-4 stroke-[2.5]" />
                </button>
              </div>
              <div className="grid h-[82px] w-[82px] place-items-center rounded-full bg-[#E6F3EB]">
                <AlarmClock className="h-10 w-10 text-[#F06B8A]" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-[18px] bottom-5 z-50">
        <button
          onClick={onAddRecord}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#5B86E5] text-[18px] font-semibold text-white shadow-[0_4px_12px_rgba(0,0,0,0.10)]"
        >
          <Plus className="h-5 w-5" />
          <span>Add Record</span>
        </button>
      </div>

      {shouldShowEmptyGuide && (
        <EmptyAddRecordGuide
          message="Add your first Blood Pressures data"
          iconSrc="/home-icons/blood-pressure.png"
        />
      )}

      {dateModalOpen && (
        <div className="absolute inset-0 z-[130] bg-black/35 px-3 pt-[148px]">
          <div className="overflow-hidden rounded-[16px] bg-white shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
            <div className="border-b border-[#D7D7D7] px-6 py-5">
              <div className="text-[18px] font-medium text-[#171717]">Select dates</div>
              <div className="mt-8 text-[18px] font-medium text-[#3A3A3A]">Dec {previewStartDay}, 2024 - Dec {previewEndDay}, 2024</div>
            </div>

            <div className="max-h-[470px] overflow-y-auto px-6 pt-6">
              <div className="grid grid-cols-7 text-center text-[16px] font-medium text-[#171717]">
                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((label) => (
                  <div key={label}>{label}</div>
                ))}
              </div>

              <div className="mt-8">
                <div className="text-[16px] font-medium text-[#171717]">December 2024</div>
                <div className="mt-6 grid grid-cols-7 gap-y-3">
                  {[1, 2, 3, 4, 5, 6, 7].map((day) => (
                    <TrackerCalendarDay key={`bp-dec-${day}`} day={day} rangeMinDay={rangeMinDay} rangeMaxDay={rangeMaxDay} startDay={rangeStartDay} endDay={rangeEndDay} onSelect={handleRangeSelect} />
                  ))}
                  {[8, 9, 10, 11, 12, 13, 14].map((day) => (
                    <TrackerCalendarDay key={`bp-dec-${day}`} day={day} rangeMinDay={rangeMinDay} rangeMaxDay={rangeMaxDay} startDay={rangeStartDay} endDay={rangeEndDay} onSelect={handleRangeSelect} />
                  ))}
                  {[15, 16, 17, 18, 19, 20, 21].map((day) => (
                    <TrackerCalendarDay key={`bp-dec-${day}`} day={day} rangeMinDay={rangeMinDay} rangeMaxDay={rangeMaxDay} startDay={rangeStartDay} endDay={rangeEndDay} onSelect={handleRangeSelect} />
                  ))}
                  {[22, 23, 24, 25, 26, 27, 28].map((day) => (
                    <TrackerCalendarDay key={`bp-dec-${day}`} day={day} rangeMinDay={rangeMinDay} rangeMaxDay={rangeMaxDay} startDay={rangeStartDay} endDay={rangeEndDay} onSelect={handleRangeSelect} />
                  ))}
                  {[29, 30, 31].map((day) => (
                    <TrackerCalendarDay key={`bp-dec-${day}`} day={day} rangeMinDay={rangeMinDay} rangeMaxDay={rangeMaxDay} startDay={rangeStartDay} endDay={rangeEndDay} onSelect={handleRangeSelect} />
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-10 border-t border-[#D7D7D7] bg-white px-8 py-5 text-[18px] font-medium text-[#53C57B]">
              <button onClick={() => setDateModalOpen(false)}>Cancel</button>
              <button
                onClick={() => {
                  setDateRangeLabel(`Dec ${previewStartDay},2024-Dec ${previewEndDay},2024`);
                  setDateModalOpen(false);
                }}
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function BloodPressureRecordScreen({
  sys,
  dia,
  pulse,
  dateValue,
  onChangeSys,
  onChangeDia,
  onChangePulse,
  onChangeDate,
  onBack,
  onSave,
}: {
  sys: string;
  dia: string;
  pulse: string;
  dateValue: Date;
  onChangeSys: (value: string) => void;
  onChangeDia: (value: string) => void;
  onChangePulse: (value: string) => void;
  onChangeDate: (value: Date) => void;
  onBack: () => void;
  onSave: () => void;
}) {
  const sysValue = Number(sys) || 0;
  const diaValue = Number(dia) || 0;
  const pulseValue = Number(pulse) || 0;
  const bpStatus = bloodPressureSummary(sysValue, diaValue);
  const bpGuide = bloodPressureGuide(sysValue, diaValue);
  const trendRows = buildBloodPressureDateRows(dateValue);
  const noteOptions = getReminderNoteOptions('Blood Pressure');
  const [noteSheetOpen, setNoteSheetOpen] = useState(false);
  const [selectedNote, setSelectedNote] = useState('Default');

  return (
    <div className="relative h-full overflow-hidden bg-[#F5F5F5]">
      <div className="h-full overflow-y-auto px-[18px] pb-8 pt-5">
      <StatusBar />
      <div className="mt-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={onBack}>
            <ArrowLeft className="h-6 w-6 text-[#171717]" />
          </button>
          <div className="text-[18px] font-semibold text-[#171717]">New record</div>
        </div>
        <button onClick={onSave} className="grid h-8 w-8 place-items-center rounded-full text-[#5B86E5]">
          <Check className="h-7 w-7 stroke-[2.8]" />
        </button>
      </div>

      <NativeAdPlaceholder className="mt-5" />

      <div className="mt-4 rounded-[16px] bg-white p-6 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
        <div className="grid grid-cols-3 gap-5">
          <BpRecordWheel
            label="Systolic"
            unit="mmHg"
            value={sysValue}
            min={40}
            max={240}
            onChange={(next) => onChangeSys(String(next))}
          />
          <BpRecordWheel
            label="Diastolic"
            unit="mmHg"
            value={diaValue}
            min={30}
            max={180}
            onChange={(next) => onChangeDia(String(next))}
          />
          <BpRecordWheel
            label="Pulse"
            unit="BMP"
            value={pulseValue}
            min={30}
            max={220}
            onChange={(next) => onChangePulse(String(next))}
          />
        </div>

        <div className="mt-8 text-center">
          <div className="text-[18px] font-semibold text-[#5B86E5]">{bpStatus}</div>
          <div className="mt-3 text-[14px] text-[#B5B5B5]">{bpGuide.description}</div>
          <div className="mt-5">
            <BpRecordStatusBar segmentIndex={bpGuide.segmentIndex} />
          </div>
        </div>
      </div>

      <div
        className="mt-6 rounded-[16px] bg-white p-6 shadow-[0_4px_12px_rgba(0,0,0,0.10)]"
        onWheelCapture={(event) => {
          event.preventDefault();
          event.stopPropagation();
          onChangeDate(shiftBloodPressureRecordDate(dateValue, event.deltaY > 0 ? 1 : -1));
        }}
      >
        <div className="flex items-center justify-between">
          <div className="text-[18px] font-semibold text-[#171717]">Trends</div>
          <button onClick={() => setNoteSheetOpen(true)} className="rounded-full bg-[#5B86E5] px-5 py-2 text-[16px] font-semibold text-white">Notes+</button>
        </div>

        <div className="mt-7 space-y-3">
          {trendRows.map((row, index) => {
            const isSelected = index === 1;
            return (
              <button
                key={`${row.year}-${row.month}-${row.day}-${row.hour}-${row.minute}-${index}`}
                onClick={() => onChangeDate(row.date)}
                className={`grid w-full grid-cols-[1.05fr_1fr_0.7fr_0.7fr_0.35fr_0.7fr] items-center rounded-full px-6 py-5 text-left ${
                  isSelected ? 'bg-[#EEF4FF] text-[#171717]' : 'text-[#BEBEBE]'
                }`}
              >
                <span className={`text-[17px] ${isSelected ? 'font-semibold' : 'font-medium'}`}>{row.year}</span>
                <span className={`text-[17px] ${isSelected ? 'font-semibold' : 'font-medium'}`}>{row.month}</span>
                <span className={`text-[17px] ${isSelected ? 'font-semibold' : 'font-medium'}`}>{row.day}</span>
                <span className={`text-[17px] ${isSelected ? 'font-semibold' : 'font-medium'}`}>{row.hour}</span>
                <span className={`text-[17px] ${isSelected ? 'font-semibold' : 'font-medium'}`}>:</span>
                <span className={`text-[17px] ${isSelected ? 'font-semibold' : 'font-medium'}`}>{row.minute}</span>
              </button>
            );
          })}
        </div>
      </div>

      {noteSheetOpen && (
        <div className="absolute inset-0 z-[130] flex items-end bg-black/50" onClick={() => setNoteSheetOpen(false)}>
          <div className="w-full rounded-t-[28px] bg-white px-5 pb-6 pt-6" onClick={(event) => event.stopPropagation()}>
            <div className="text-center text-[18px] font-semibold text-[#171717]">Note</div>
            <div className="mt-6 flex flex-wrap gap-4">
              {noteOptions.map((item) => (
                <button
                  key={item}
                  onClick={() => setSelectedNote(item)}
                  className={`rounded-full px-8 py-4 text-[13px] font-medium ${
                    selectedNote === item ? 'bg-[#EEF4FF] text-[#171717] ring-1 ring-[#5B86E5]' : 'bg-[#EEF4FF] text-[#171717]'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
            <button onClick={() => setNoteSheetOpen(false)} className="mt-8 flex h-[56px] w-full items-center justify-center rounded-full bg-[#5B86E5] text-[18px] font-semibold text-white">
              Save
            </button>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}

function BpRecordWheel({
  label,
  unit,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  unit: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
}) {
  const safeValue = clampBloodPressureWheel(value || min, min, max);
  const prevValue = clampBloodPressureWheel(safeValue - 1, min, max);
  const nextValue = clampBloodPressureWheel(safeValue + 1, min, max);

  const updateValue = (delta: number) => onChange(clampBloodPressureWheel(safeValue + delta, min, max));

  return (
    <div>
      <div
        className="rounded-[16px] bg-[#5B86E5] px-4 py-6 text-center text-white"
        onWheelCapture={(event) => {
          event.preventDefault();
          event.stopPropagation();
          updateValue(event.deltaY > 0 ? 1 : -1);
        }}
      >
        <button onClick={() => updateValue(-1)} className="block w-full text-[16px] text-white/60">
          {prevValue}
        </button>
        <div className="mx-auto mt-4 h-px w-[60px] bg-white/55" />
        <button onClick={() => updateValue(0)} className="health-value mt-4 block w-full text-white">
          {safeValue}
        </button>
        <div className="mx-auto mt-4 h-px w-[60px] bg-white/55" />
        <button onClick={() => updateValue(1)} className="mt-4 block w-full text-[16px] text-white/60">
          {nextValue}
        </button>
      </div>

      <div className="mt-3 text-center">
        <div className="text-[18px] font-medium text-[#171717]">{label}</div>
        <div className="mt-2 text-[16px] text-[#B5B5B5]">{unit}</div>
      </div>
    </div>
  );
}

function BpRecordStatusBar({ segmentIndex }: { segmentIndex: number }) {
  const segmentColors = ['#3F7AEC', '#08D21E', '#FFD12F', '#FF7645', '#FF5555', '#FF2C2C'];
  const pointerLeft = `calc(${((segmentIndex + 0.5) / segmentColors.length) * 100}% - 12px)`;

  return (
    <div className="relative pt-1">
      <div className="grid grid-cols-6 gap-2">
        {segmentColors.map((color) => (
          <div key={color} className="h-6 rounded-full" style={{ backgroundColor: color }} />
        ))}
      </div>
      <div className="absolute top-[30px] h-0 w-0 border-l-[12px] border-r-[12px] border-t-0 border-b-[20px] border-l-transparent border-r-transparent border-b-[#171717]" style={{ left: pointerLeft }} />
    </div>
  );
}

function BloodPressureReportScreen({
  record,
  onBack,
  onDone,
  onOpenHistory,
  onOpenArticle,
  actionLabel = 'Done',
}: {
  record: BloodPressureRecord;
  onBack: () => void;
  onDone: () => void;
  onOpenHistory: () => void;
  onOpenArticle: (article: InfoArticle) => void;
  actionLabel?: string;
}) {
  const conditionTitle = record.note;
  const conditionRange =
    record.note === 'Hypotension'
      ? 'SYS < 90 or DIA < 60'
      : record.note === 'Normal'
        ? 'SYS 90-119 and DIA 60-79'
        : record.note === 'Elevated'
          ? 'SYS 120-129 and DIA < 80'
          : record.note === 'Hypertension.Stage 1'
            ? 'SYS 130-139 or DIA 80-89'
            : record.note === 'Hypertension.Stage 2'
              ? 'SYS >= 140 or DIA >= 90'
              : 'Consult a doctor if readings stay high';
  const gaugePercent = Math.max(4, Math.min(96, ((record.sys + record.dia) / 2 / 180) * 100));
  const trendData = [
    { top: 90, bottom: 75, height: 66 },
    { top: 90, bottom: 75, height: 78 },
    { top: 90, bottom: 75, height: 88 },
  ];

  return (
    <div className="h-full overflow-y-auto bg-[#F5F5F5]">
      <div className="bg-[#5B86E5] px-[18px] pb-[52px] pt-5 text-white">
        <StatusBar light />
        <div className="mt-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={onBack}>
              <ArrowLeft className="h-8 w-8" />
            </button>
            <div className="text-[24px] font-semibold tracking-[-0.02em]">Result</div>
          </div>
          <button onClick={onDone} className="text-[16px] font-semibold">
            {actionLabel}
          </button>
        </div>

        <div className="mt-10 grid grid-cols-3 gap-5">
          <div>
            <div className="text-[13px] text-white/95">Systolic</div>
            <div className="health-value mt-4">{record.sys}</div>
            <div className="mt-4 text-[12px] text-white/88">mmHg</div>
          </div>
          <div className="text-center">
            <div className="text-[13px] text-white/95">Diastolic</div>
            <div className="health-value mt-4">{record.dia}</div>
            <div className="mt-4 text-[12px] text-white/88">mmHg</div>
          </div>
          <div className="text-right">
            <div className="text-[13px] text-white/95">Pulse</div>
            <div className="health-value mt-4">{record.pulse}</div>
            <div className="mt-4 text-[12px] text-white/88">BMP</div>
          </div>
        </div>

        <div className="mt-8 text-[14px] font-medium text-white">{record.time}</div>
      </div>

      <div className="-mt-10 space-y-4 rounded-t-[40px] bg-[#F5F5F5] px-[18px] pb-6 pt-10">
        <div className="rounded-[16px] bg-white p-4 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
          <div className="rounded-[16px] bg-[#FCFCFC] px-4 py-5">
            <div className="text-center text-[18px] font-semibold text-[#5B86E5]">{conditionTitle}</div>
            <div className="mt-3 text-center text-[13px] font-medium text-[#B9B9B9]">{conditionRange}</div>
            <div className="relative mt-6 px-3">
              <div className="h-[16px] rounded-full bg-[linear-gradient(90deg,#4A80F0_0%,#32D1FF_18%,#65FF35_36%,#FFF53A_58%,#FFA44C_78%,#FF3934_100%)]" />
              <div
                className="absolute top-1/2 h-[44px] w-[8px] -translate-y-1/2 rounded-full border-[2px] border-white bg-[#FF9C4A] shadow-[0_4px_12px_rgba(0,0,0,0.10)]"
                style={{ left: `calc(${gaugePercent}% - 4px)` }}
              />
            </div>
          </div>
        </div>

        <ExclusiveAdviceCard advice={exclusiveAdviceSets.bloodPressure} className="" />

        <div className="rounded-[16px] bg-white p-5 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
          <div className="text-[19px] font-semibold text-[#171717]">Recommended Reading</div>
          <div className="mt-5 space-y-4">
            <button onClick={() => onOpenArticle(infoArticleLookup['bp-medications']!)} className="flex w-full items-center justify-between gap-4 text-left">
              <div className="flex-1 text-[17px] font-medium leading-[1.5] text-[#1A1A1A]">Medications for Hypertension</div>
              <div className="h-[88px] w-[100px] shrink-0 rounded-[16px] bg-[linear-gradient(135deg,#F2C6A7_0%,#D9A07B_100%)]" />
            </button>
            <button onClick={() => onOpenArticle(infoArticleLookup['bp-types']!)} className="flex w-full items-center justify-between gap-4 text-left">
              <div className="flex-1 text-[17px] font-medium leading-[1.5] text-[#1A1A1A]">Types of Hypertension</div>
              <div className="h-[88px] w-[100px] shrink-0 rounded-[16px] bg-[linear-gradient(135deg,#F8D8C8_0%,#EDB192_100%)]" />
            </button>
          </div>
        </div>

        <div className="rounded-[16px] bg-white p-4 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
          <div className="flex items-center justify-between">
            <div className="text-[18px] font-semibold text-[#171717]">Trends</div>
            <button onClick={onOpenHistory} className="flex items-center gap-1 text-[14px] font-medium text-[#C2C2C2]">
              <span>History</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-4 rounded-[16px] bg-[#FCFCFC] px-4 pb-4 pt-4">
            <div className="relative px-1">
              <div className="absolute inset-x-2 top-[10px] h-px bg-[#ECECEC]" />
              <div className="absolute inset-x-2 top-[40px] h-px bg-[#ECECEC]" />
              <div className="absolute inset-x-2 top-[70px] h-px bg-[#ECECEC]" />
              <div className="absolute inset-x-2 top-[100px] h-px bg-[#ECECEC]" />
              <div className="px-2">
                <div className="mb-3 flex justify-between text-[11px] text-[#C3C3C3]">
                  <span>100</span>
                  <span>90</span>
                </div>
                <div className="grid grid-cols-3 items-end gap-3 text-center">
                  {trendData.map((item, index) => (
                    <div key={`${item.top}-${index}`} className="flex flex-col items-center">
                      <div className="text-[11px] text-[#B9B9B9]">{item.top}</div>
                      <div className="mt-1 flex h-[82px] items-end">
                        <div className="w-[34px] rounded-full bg-[#05D91B]" style={{ height: `${Math.round(item.height * 0.8)}px` }} />
                      </div>
                      <div className="mt-1 text-[11px] text-[#B9B9B9]">{item.bottom}</div>
                      <div className="mt-1 text-[11px] text-[#B9B9B9]">12.20</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BloodPressureHistoryScreen({
  records,
  onBack,
  onAddRecord,
  onOpenRecord,
  showEmptyGuide = true,
}: {
  records: BloodPressureRecord[];
  onBack: () => void;
  onAddRecord: () => void;
  onOpenRecord: (id: number) => void;
  showEmptyGuide?: boolean;
}) {
  const shouldShowEmptyGuide = records.length === 0 && showEmptyGuide;

  return (
    <div className="relative h-full overflow-hidden bg-white">
      <div className="h-full overflow-y-auto px-[18px] pb-[104px] pt-5">
        <StatusBar />
        <MeasureTopBar title="History" onBack={onBack} />

        <div className="mt-4 rounded-[16px] bg-[#F5F7F5] px-3 py-3">
          <div className="flex items-center justify-between text-[14px] font-medium text-[#6B736D]">
            <span>Dec 11,2024-Dec 11,2024</span>
            <ChevronRight className="h-5 w-5 rotate-90 text-[#8C948E]" />
          </div>
        </div>

        <NativeAdPlaceholder className="mt-4" />

        {records.length > 0 ? (
          <div className="mt-4 space-y-3">
            {records.map((record) => (
              <button
                key={record.id}
                onClick={() => onOpenRecord(record.id)}
                className="w-full rounded-[16px] bg-white p-4 text-left shadow-[0_4px_12px_rgba(0,0,0,0.10)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[14px] text-[#66706A]">
                    <span className="font-medium text-[#171717]">Normal</span>
                    <span>{record.time}</span>
                    <span>{record.sys}</span>
                    <span>Systolic</span>
                    <span>{record.dia}</span>
                    <span>Diastolic</span>
                  </div>
                  <ChevronRight className="mt-2 h-5 w-5 text-[#98A09A]" />
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="mt-10 flex flex-col items-center">
            <div className="grid h-[155px] w-[174px] place-items-center rounded-[16px] bg-[#FFF4E8]">
              <div className="grid place-items-center">
                <div className="text-[48px]">??</div>
              </div>
            </div>
            <div className="mt-4 text-[20px] text-[#171717]">There are no items.</div>
          </div>
        )}
      </div>

      <div className="absolute inset-x-[18px] bottom-5 z-50">
        <button
          onClick={onAddRecord}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#5B86E5] text-[18px] font-semibold text-white shadow-[0_4px_12px_rgba(0,0,0,0.10)]"
        >
          <Plus className="h-5 w-5" />
          <span>Add Record</span>
        </button>
      </div>

      {shouldShowEmptyGuide && (
        <EmptyAddRecordGuide
          message="Add your first Blood Pressures data"
          iconSrc="/home-icons/blood-pressure.png"
        />
      )}
    </div>
  );
}
function HeartHistoryScreen({
  records,
  onBack,
  onMeasure,
  onOpenRecord,
}: {
  records: HeartRecord[];
  onBack: () => void;
  onMeasure: () => void;
  onOpenRecord: (id: number) => void;
}) {
  return (
    <div className="relative h-full overflow-hidden bg-white">
      <div className="h-full overflow-y-auto px-[18px] pb-[126px] pt-5">
        <StatusBar />
        <MeasureTopBar title="History" onBack={onBack} />

        <NativeAdPlaceholder className="mt-4" />

        <div className="mt-8 space-y-5">
          {records.map((record) => (
            <button
              key={record.id}
              onClick={() => onOpenRecord(record.id)}
              className="block w-full rounded-[16px] bg-white px-6 py-6 text-left shadow-[0_4px_12px_rgba(0,0,0,0.10)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="text-[16px] font-medium text-[#171717]">{record.time}</div>
                <ChevronRight className="mt-0.5 h-7 w-7 text-[#BDBDBD]" />
              </div>

              <div className="mt-8 grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="health-value text-[#171717]">{record.stress}</span>
                    <span className="text-[14px] font-semibold leading-none text-[#BDBDBD]">%</span>
                  </div>
                  <div className="mt-1.5 text-[16px] font-medium text-[#171717]">Stress</div>
                </div>
                <div className="text-center">
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="health-value text-[#171717]">{record.heartRate}</span>
                    <span className="text-[14px] font-semibold leading-none text-[#BDBDBD]">BPM</span>
                  </div>
                  <div className="mt-1.5 text-[16px] font-medium text-[#171717]">Heart Rate</div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="absolute inset-x-[18px] bottom-[28px]">
        <button
          onClick={onMeasure}
          className="flex h-[56px] w-full items-center justify-center gap-2.5 rounded-full bg-[#5B86E5] text-[18px] font-semibold text-white shadow-[0_4px_12px_rgba(0,0,0,0.10)]"
        >
          <Fingerprint className="h-7 w-7 stroke-[2.2]" />
          <span>Measure</span>
        </button>
      </div>
    </div>
  );
}

function BloodSugarOverviewScreen({
  latestRecord,
  records,
  onBack,
  onAddRecord,
  onOpenHistory,
  onOpenReminder,
  onOpenArticle,
  onOpenLatest,
  onOpenRecord,
  showEmptyGuide = true,
}: {
  latestRecord: BloodSugarRecord | null;
  records: BloodSugarRecord[];
  onBack: () => void;
  onAddRecord: () => void;
  onOpenHistory: () => void;
  onOpenReminder: () => void;
  onOpenArticle: (article: InfoArticle) => void;
  onOpenLatest: () => void;
  onOpenRecord: (id: number) => void;
  showEmptyGuide?: boolean;
}) {
  const [filterSheetOpen, setFilterSheetOpen] = useState(false);
  const shouldShowEmptyGuide = records.length === 0 && showEmptyGuide;
  const [selectedFilter, setSelectedFilter] = useState<
    'All' | 'Default' | 'During fasting' | 'Before eating' | 'After eating (1h)' | 'After eating (2h)' | 'Before bedtime' | 'Before workout' | 'After workout'
  >('Default');

  const filteredRecords = (() => {
    if (selectedFilter === 'All' || selectedFilter === 'Default') {
      return records;
    }
    if (selectedFilter === 'During fasting') {
      return records.filter((record) => record.type === 'Fasting');
    }
    if (selectedFilter === 'Before eating') {
      return records.filter((record) => record.type === 'Before meal');
    }
    if (selectedFilter === 'After eating (1h)' || selectedFilter === 'After eating (2h)') {
      return records.filter((record) => record.type === 'After meal');
    }
    return records;
  })();
  const activeRecords = filteredRecords.length > 0 ? filteredRecords : records;
  const currentRecord = activeRecords[0] ?? latestRecord;
  const recentValue = currentRecord?.unit ?? 4.4;
  const average3Days =
    activeRecords.length > 0
      ? activeRecords.slice(0, 3).reduce((sum, record) => sum + record.unit, 0) / Math.min(activeRecords.length, 3)
      : recentValue;
  const averageWeek =
    activeRecords.length > 0
      ? activeRecords.slice(0, 7).reduce((sum, record) => sum + record.unit, 0) / Math.min(activeRecords.length, 7)
      : recentValue;
  const averageMonth =
    activeRecords.length > 0
      ? activeRecords.slice(0, 30).reduce((sum, record) => sum + record.unit, 0) / Math.min(activeRecords.length, 30)
      : recentValue;
  const chartRecords = activeRecords.slice(0, 3).reverse();
  const displayRecords = records.slice(0, 2);
  const filterOptions: Array<{
    value: 'All' | 'Default' | 'During fasting' | 'Before eating' | 'After eating (1h)' | 'After eating (2h)' | 'Before bedtime' | 'Before workout' | 'After workout';
    icon: string;
  }> = [
    { value: 'All', icon: bloodSugarFilterIcons.all },
    { value: 'Default', icon: bloodSugarFilterIcons.default },
    { value: 'During fasting', icon: bloodSugarFilterIcons.fasting },
    { value: 'Before eating', icon: bloodSugarFilterIcons.beforeEating },
    { value: 'After eating (1h)', icon: bloodSugarFilterIcons.afterEating1h },
    { value: 'After eating (2h)', icon: bloodSugarFilterIcons.afterEating2h },
    { value: 'Before bedtime', icon: bloodSugarFilterIcons.beforeBedtime },
    { value: 'Before workout', icon: bloodSugarFilterIcons.beforeWorkout },
    { value: 'After workout', icon: bloodSugarFilterIcons.afterWorkout },
  ];
  const summaryCards = [
    { label: 'Recent', value: recentValue, compact: true },
    { label: 'Average (3days)', value: average3Days, compact: false },
    { label: 'Average (week)', value: averageWeek, compact: false },
    { label: 'Average (month)', value: averageMonth, compact: false },
  ];

  return (
    <div className="relative h-full overflow-hidden bg-[linear-gradient(180deg,#F6FBF8_0%,#EEF5F1_100%)]">
      <div className="h-full overflow-y-auto pb-[106px]">
        <div className="bg-[linear-gradient(180deg,#6D97F0_0%,#5B86E5_34%,#4A73CF_100%)] px-[18px] pb-6 pt-5 text-white">
          <StatusBar light />
          <div className="mt-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button onClick={onBack} className="grid h-8 w-8 place-items-center text-white">
                <ArrowLeft className="h-6 w-6" />
              </button>
              <div className="flex items-center gap-2">
                <div className="text-[24px] font-semibold tracking-[-0.03em] text-white/65">Blood Sugar</div>
                <div className="grid h-6 w-6 place-items-center rounded-full bg-white/96 shadow-[0_6px_14px_rgba(32,78,51,0.14)]">
                  <ClipboardList className="h-[13px] w-[13px] text-[#4A73CF] stroke-[2.3]" />
                </div>
              </div>
            </div>
            <button onClick={onOpenReminder} className="grid h-6 w-6 place-items-center text-white/70">
              <AlarmClock className="h-5 w-5 stroke-[2.1]" />
            </button>
          </div>

          <div className="mt-[5px] flex items-center justify-between">
            <div className="text-[18px] font-semibold">Detail</div>
            <button
              onClick={() => setFilterSheetOpen(true)}
              className="flex h-10 items-center gap-2 rounded-full bg-white/20 px-4 text-[14px] font-medium text-white"
            >
              <span>{selectedFilter}</span>
              <Filter className="h-4 w-4" />
            </button>
          </div>

          <div className="-mx-[18px] mt-4 overflow-x-auto px-[18px] pb-1">
            <div className="flex min-w-max gap-4 pr-12">
              {summaryCards.map((card) => (
                <div
                  key={card.label}
                  className={`rounded-[16px] bg-white px-4 pb-4 pt-3 shadow-[0_4px_12px_rgba(0,0,0,0.10)] ${
                    card.compact ? 'w-[126px]' : 'w-[168px]'
                  }`}
                >
                  <div className="text-[14px] font-medium text-[#171717]">{card.label}</div>
                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="health-value text-[#5B86E5]">{card.value.toFixed(1)}</span>
                    <span className="text-[12px] font-medium text-[#B6B6B6]">mmol/L</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4 rounded-t-[24px] bg-[linear-gradient(180deg,#F8FCFA_0%,#F0F6F2_100%)] px-[18px] pb-4 pt-5">
          <div className="soft-card p-4">
            <div className="rounded-[16px] bg-[linear-gradient(180deg,#FCFEFD_0%,#F3F8F5_100%)] px-4 pb-5 pt-6">
              <div className="grid grid-cols-4 text-[11px] text-[#C3C3C3]">
                <span>12</span>
                <span />
                <span />
                <span className="text-right">{Math.max(...activeRecords.map((record) => record.unit), 9.7).toFixed(1)}</span>
              </div>
              <div className="mt-4 flex h-[182px] items-end justify-around border-b border-dashed border-[#E7E7E7] px-3">
                {chartRecords.map((record) => {
                  const height = Math.max(62, Math.min(142, record.unit * 14));
                  const isAlert = record.state === 'Diabetes' || record.state === 'Pre-diabetes';
                  return (
                    <div key={record.id} className="flex flex-col items-center">
                      <div className="mb-2 text-[11px] text-[#B8B8B8]">{record.unit.toFixed(1)}</div>
                      <div className={`relative w-[23px] rounded-t-full ${isAlert ? 'bg-[#FFD9CF]' : 'bg-[#D5F9D5]'}`} style={{ height }}>
                        <div
                          className={`absolute left-1/2 top-[-10px] h-[18px] w-[18px] -translate-x-1/2 rounded-full ${
                            isAlert ? 'bg-[#FF7A4B]' : 'bg-[#0FD52A]'
                          }`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="mt-5 flex justify-around text-[11px] text-[#BABABA]">
                {chartRecords.map((record) => (
                  <span key={`chart-${record.id}`}>12.20</span>
                ))}
              </div>
            </div>
          </div>

          <div className="soft-card p-4">
            {displayRecords.length > 0 ? (
              <div className="space-y-3">
                {displayRecords.map((record) => (
                  <button key={record.id} onClick={() => onOpenRecord(record.id)} className="flex w-full items-start gap-4 text-left">
                  <div className="w-[88px] shrink-0 pt-1">
                    <div className="health-value text-[#171717]">{record.unit.toFixed(1)}</div>
                    <div className="mt-3 text-[11px] text-[#B1B1B1]">mmol/L</div>
                  </div>
                  <div className={`mt-1 h-[126px] w-1 rounded-full ${record.state === 'Normal' ? 'bg-[#13D826]' : 'bg-[#FF7A4B]'}`} />
                  <div className="min-w-0 flex-1 pt-1">
                    <div className="text-[22px] font-semibold leading-none text-[#171717]">{record.state}</div>
                    <div className="mt-5 flex items-center gap-2 text-[13px] text-[#171717]">
                          <span className="text-[22px] leading-none">{bloodSugarFilterIcon(selectedFilter)}</span>
                          <span className="font-medium">{selectedFilter}</span>
                    </div>
                    <div className="mt-4 text-[11px] text-[#B1B1B1]">{record.time}</div>
                  </div>
                  <ChevronRight className="mt-10 h-6 w-6 shrink-0 text-[#BEBEBE]" />
                  </button>
                ))}
              </div>
            ) : (
              <div className="rounded-[8px] bg-[#F7F7F7] px-4 py-6 text-center text-[13px] text-[#9A9683]">Save your first blood sugar record to start tracking.</div>
            )}
            <button onClick={onOpenHistory} className="mt-5 flex h-[58px] w-full items-center justify-center rounded-full bg-[#EEF4FF] text-[18px] font-semibold text-[#171717]">
              All History
            </button>
          </div>

          <div className="soft-card p-4">
            <div className="text-[16px] font-semibold text-[#171717]">Statistics</div>
            <div className="mt-4 flex items-center gap-4">
              <div className="relative grid h-[110px] w-[110px] place-items-center">
                <div className="absolute inset-0 rounded-full border-[10px] border-[#E4EFE9]" />
                <div className="absolute inset-0 rounded-full border-[10px] border-transparent border-t-[#9ACFAE] border-r-[#56AD76] border-b-[#FFC844] border-l-[#FF7A4B] rotate-[20deg]" />
                <div className="text-center">
                  <div className="text-[18px] font-semibold text-[#171717]">{records.length}</div>
                  <div className="text-[11px] text-[#A39A94]">In total</div>
                </div>
              </div>
              <div className="grid flex-1 gap-3 text-[14px] text-[#171717]">
                <LegendDot color="#9ACFAE" label="Low" />
                <LegendDot color="#5B86E5" label="Normal" />
                <LegendDot color="#FFB84D" label="Pre-diabetes" />
                <LegendDot color="#F15F52" label="Diabetes" />
              </div>
            </div>
          </div>

          <div className="soft-card p-4">
            <div className="text-[16px] font-semibold text-[#171717]">Recommended Reading</div>
            <div className="mt-3 space-y-3">
              <button onClick={() => onOpenArticle(infoArticleLookup['sugar-metabolism']!)} className="flex w-full items-center gap-3 text-left">
                <div className="flex-1 text-[14px] leading-[1.6] text-[#171717]">Understanding Glucose Metabolism</div>
                <div className="h-[84px] w-[84px] rounded-[10px] bg-[linear-gradient(135deg,#FFE2D9_0%,#F8B79F_100%)]" />
              </button>
              <button onClick={() => onOpenArticle(infoArticleLookup['sugar-type1-vs-type2']!)} className="flex w-full items-center gap-3 text-left">
                <div className="flex-1 text-[14px] leading-[1.6] text-[#171717]">Type 1 vs Type 2 Diabetes</div>
                <div className="h-[84px] w-[84px] rounded-[10px] bg-[linear-gradient(135deg,#FFDCD3_0%,#F29986_100%)]" />
              </button>
            </div>
          </div>

          <div className="soft-card p-4">
            <div className="text-[16px] font-semibold text-[#171717]">Reminder</div>
            <div className="mt-3 flex items-center justify-between rounded-[16px] bg-[linear-gradient(180deg,#F6FBF8_0%,#EEF6F1_100%)] px-4 py-4">
              <div>
                <div className="text-[14px] leading-[1.8] text-[#171717]">Schedule smart alarms for health</div>
                <button onClick={onOpenReminder} className="mt-4 flex h-[54px] items-center gap-2 rounded-full bg-[#5B86E5] px-6 text-[14px] font-semibold text-white">
                  <span>Add Reminder</span>
                  <ChevronRight className="h-4 w-4 stroke-[2.5]" />
                </button>
              </div>
              <div className="grid h-[82px] w-[82px] place-items-center rounded-full bg-[#E6F3EB]">
                <AlarmClock className="h-10 w-10 text-[#F06B8A]" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-[18px] bottom-5 z-50">
        <button
          onClick={onAddRecord}
          className="flex h-[58px] w-full items-center justify-center gap-2 rounded-full bg-[#5B86E5] text-[18px] font-semibold text-white shadow-[0_4px_12px_rgba(0,0,0,0.10)]"
        >
          <Plus className="h-5 w-5" />
          <span>Add Record</span>
        </button>
      </div>

      {showEmptyGuide && (
        <EmptyAddRecordGuide
          message="Add your first Blood Sugar data"
          iconSrc="/home-icons/blood-sugar.png"
        />
      )}

      {filterSheetOpen && (
        <div className="absolute inset-0 z-[130] bg-black/35" onClick={() => setFilterSheetOpen(false)}>
          <div
            className="absolute inset-x-0 bottom-0 top-[208px] rounded-t-[28px] bg-white px-6 pb-8 pt-6 shadow-[0_4px_12px_rgba(0,0,0,0.10)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="space-y-1 pt-1">
              {filterOptions.map((option) => {
                const active = selectedFilter === option.value;
                return (
                  <button
                    key={option.value}
                    onClick={() => {
                      setSelectedFilter(option.value);
                      setFilterSheetOpen(false);
                    }}
                    className="flex w-full items-center justify-between border-b border-[#EFF1F0] py-4 text-left last:border-b-0"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-[20px] leading-none">{option.icon}</span>
                      <span className="text-[16px] font-medium text-[#171717]">{option.value}</span>
                    </div>
                    <div className={`grid h-5 w-5 place-items-center rounded-full border ${active ? 'border-[#5B86E5] bg-[#5B86E5]' : 'border-[#C9CFCC] bg-white'}`}>
                      {active ? <Check className="h-3.5 w-3.5 text-white" /> : null}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function BloodSugarRecordScreen({
  unit,
  type,
  onChangeUnit,
  onChangeType,
  onBack,
  onSave,
}: {
  unit: number;
  type: BloodSugarType;
  onChangeUnit: (value: number) => void;
  onChangeType: (value: BloodSugarType) => void;
  onBack: () => void;
  onSave: () => void;
}) {
  const [displayUnit, setDisplayUnit] = useState<'mg/dL' | 'mmol/L'>('mmol/L');
  const [datePickerOpen, setDatePickerOpen] = useState(false);
  const [statePickerOpen, setStatePickerOpen] = useState(false);
  const [yearIndex, setYearIndex] = useState(1);
  const [monthIndex, setMonthIndex] = useState(1);
  const [dayIndex, setDayIndex] = useState(1);
  const [hourIndex, setHourIndex] = useState(1);
  const [minuteIndex, setMinuteIndex] = useState(1);
  const [stateLabel, setStateLabel] = useState<
    'Default' | 'During fasting' | 'Before eating' | 'After eating (1h)' | 'After eating (2h)' | 'Before bedtime' | 'Before workout' | 'After workout'
  >('Default');

  const years = ['2023', '2024', '2025'];
  const months = ['Nov', 'Des', 'Nov'];
  const days = ['10', '11', '12'];
  const hours = ['05', '06', '07'];
  const minutes = ['53', '54', '55'];
  const stateOptions: Array<{
    value: 'Default' | 'During fasting' | 'Before eating' | 'After eating (1h)' | 'After eating (2h)' | 'Before bedtime' | 'Before workout' | 'After workout';
    icon: string;
    type: BloodSugarType;
  }> = [
    { value: 'Default', icon: bloodSugarFilterIcons.default, type: 'Fasting' },
    { value: 'During fasting', icon: bloodSugarFilterIcons.fasting, type: 'Fasting' },
    { value: 'Before eating', icon: bloodSugarFilterIcons.beforeEating, type: 'Before meal' },
    { value: 'After eating (1h)', icon: bloodSugarFilterIcons.afterEating1h, type: 'After meal' },
    { value: 'After eating (2h)', icon: bloodSugarFilterIcons.afterEating2h, type: 'After meal' },
    { value: 'Before bedtime', icon: bloodSugarFilterIcons.beforeBedtime, type: 'Before meal' },
    { value: 'Before workout', icon: bloodSugarFilterIcons.beforeWorkout, type: 'Before meal' },
    { value: 'After workout', icon: bloodSugarFilterIcons.afterWorkout, type: 'After meal' },
  ];
  const sliderStops = [0, 18, 36, 54, 72, 90, 108, 126, 144, 162, 180];
  const mgdlValue = Math.max(0, Math.min(180, Math.round(unit * 18)));
  const derivedUnit = Number((mgdlValue / 18).toFixed(1));
  const sliderLabels = displayUnit === 'mmol/L' ? ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'] : sliderStops.map(String);
  const state = bloodSugarState(derivedUnit, type);
  const displayValue = displayUnit === 'mmol/L' ? derivedUnit.toFixed(1) : mgdlValue.toString();
  const rangeLabel =
    state === 'Low' ? '<4.0' : state === 'Normal' ? '4.0-5.5' : state === 'Pre-diabetes' ? '5.6-6.9' : '>=7.0';
  const stateColor = state === 'Low' ? '#3B78ED' : state === 'Normal' ? '#12D61D' : state === 'Pre-diabetes' ? '#FFCC28' : '#FF7A4B';
  const statusSegmentIndex = state === 'Low' ? 0 : state === 'Normal' ? 1 : state === 'Pre-diabetes' ? 2 : 3;
  const currentDateText = `${years[yearIndex]}-${months[monthIndex] === 'Des' ? '12' : '11'}-${days[dayIndex]} ${hours[hourIndex]}:${minutes[minuteIndex]}`;
  const setSugarFromMgdl = (value: number) => onChangeUnit(Number((Math.max(0, Math.min(180, value)) / 18).toFixed(1)));

  return (
    <div className="h-full overflow-y-auto bg-[#F6FAF7] px-[18px] pt-5">
      <StatusBar />
      <div className="mt-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={onBack}>
            <ArrowLeft className="h-6 w-6 text-[#171717]" />
          </button>
          <div className="text-[18px] font-semibold text-[#171717]">New record</div>
        </div>
        <button onClick={onSave} className="grid h-8 w-8 place-items-center rounded-full text-[#5B86E5]">
          <Check className="h-6 w-6 stroke-[2.8]" />
        </button>
      </div>

      <div className="mt-6 space-y-3">
        <button onClick={() => setDatePickerOpen(true)} className="w-full rounded-[16px] bg-white px-5 py-4 text-left shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
          <div className="flex items-center justify-between">
            <div className="text-[16px] font-semibold text-[#171717]">Date & Time</div>
            <div className="flex items-center gap-3 text-[14px] text-[#B8B8B8]">
              <span>{currentDateText}</span>
              <ChevronRight className="h-5 w-5" />
            </div>
          </div>
        </button>

        <button onClick={() => setStatePickerOpen(true)} className="w-full rounded-[16px] bg-white px-5 py-4 text-left shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
          <div className="flex items-center justify-between">
            <div className="text-[16px] font-semibold text-[#171717]">State</div>
            <div className="flex items-center gap-3 text-[14px] text-[#B8B8B8]">
              <span className="text-[28px] leading-none">{bloodSugarFilterIcon(stateLabel)}</span>
              <span className="font-medium">{stateLabel}</span>
              <ChevronRight className="h-5 w-5" />
            </div>
          </div>
        </button>

        <div className="rounded-[16px] bg-white px-5 pb-6 pt-4 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
          <div className="mx-auto flex w-full max-w-[278px] rounded-full bg-[#F6F7F4] p-[4px]">
            <button
              onClick={() => setDisplayUnit('mg/dL')}
              className={`flex-1 rounded-full px-3 py-2.5 text-[14px] font-medium ${displayUnit === 'mg/dL' ? 'bg-[#5B86E5] text-white' : 'text-[#C0C0C0]'}`}
            >
              mg/dL
            </button>
            <button
              onClick={() => setDisplayUnit('mmol/L')}
              className={`flex-1 rounded-full px-3 py-2.5 text-[14px] font-medium ${displayUnit === 'mmol/L' ? 'bg-[#5B86E5] text-white' : 'text-[#C0C0C0]'}`}
            >
              mmol/L
            </button>
          </div>

          <div className="health-value mt-7 text-center text-[#5B86E5]">{displayValue}</div>

          <div className="mt-7 px-1">
            <input
              type="range"
              min={0}
              max={180}
              step={1}
              value={mgdlValue}
              onChange={(event) => setSugarFromMgdl(Number(event.target.value))}
              className="h-[4px] w-full cursor-pointer appearance-none rounded-full bg-[#D9D9D9]"
            />
            <div className="mt-3 flex justify-between text-[10px] text-[#A7A7A7]">
              {sliderStops.map((stop, index) => (
                <button key={stop} onClick={() => setSugarFromMgdl(stop)} className="min-w-[16px] text-center">
                  {sliderLabels[index]}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7 text-center text-[16px] font-semibold" style={{ color: stateColor }}>
            {state}
          </div>
          <div className="mt-4 text-center text-[13px] font-medium text-[#B7B7B7]">{rangeLabel}</div>

          <div className="relative mt-7 px-1 pb-5">
            <div className="grid grid-cols-4 gap-4">
              <div className="h-[22px] rounded-full bg-[#3B78ED]" />
              <div className="h-[22px] rounded-full bg-[#0FD41E]" />
              <div className="h-[22px] rounded-full bg-[#FFCC28]" />
              <div className="h-[22px] rounded-full bg-[#FF7A4B]" />
            </div>
            <div className="absolute -bottom-1 transition-all duration-200" style={{ left: `calc(${(statusSegmentIndex + 0.5) * 25}% - 16px)` }}>
              <div className="h-0 w-0 border-l-[15px] border-r-[15px] border-t-0 border-b-[24px] border-l-transparent border-r-transparent border-b-[#171717]" />
            </div>
          </div>
        </div>
      </div>

      {datePickerOpen && (
        <div className="absolute inset-0 z-[130] bg-black/35" onClick={() => setDatePickerOpen(false)}>
          <div className="absolute inset-x-0 bottom-0 rounded-t-[28px] bg-white px-5 pb-7 pt-6 shadow-[0_4px_12px_rgba(0,0,0,0.10)]" onClick={(event) => event.stopPropagation()}>
            <div className="text-center text-[18px] font-semibold text-[#171717]">Date</div>
            <div className="mt-7">
              <div className="relative">
                <div className="absolute inset-x-0 top-1/2 h-[62px] -translate-y-1/2 rounded-full bg-[#EEF4FF]" />
                <div className="relative grid grid-cols-[1fr_1fr_44px_44px_24px_44px] items-center gap-x-2 text-center">
                  <DateWheelColumn values={years} selectedIndex={yearIndex} onSelect={setYearIndex} />
                  <DateWheelColumn values={months} selectedIndex={monthIndex} onSelect={setMonthIndex} />
                  <DateWheelColumn values={days} selectedIndex={dayIndex} onSelect={setDayIndex} />
                  <DateWheelColumn values={hours} selectedIndex={hourIndex} onSelect={setHourIndex} />
                  <div className="flex h-[150px] items-center justify-center text-[18px] font-medium text-[#BDBDBD]">:</div>
                  <DateWheelColumn values={minutes} selectedIndex={minuteIndex} onSelect={setMinuteIndex} />
                </div>
              </div>
            </div>
            <button onClick={() => setDatePickerOpen(false)} className="mt-7 flex h-[52px] w-full items-center justify-center rounded-full bg-[#5B86E5] text-[18px] font-semibold text-white">
              Save
            </button>
          </div>
        </div>
      )}

      {statePickerOpen && (
        <div className="absolute inset-0 z-[130] bg-black/35" onClick={() => setStatePickerOpen(false)}>
          <div className="absolute inset-x-0 bottom-0 top-[208px] rounded-t-[28px] bg-white px-6 pb-8 pt-6 shadow-[0_4px_12px_rgba(0,0,0,0.10)]" onClick={(event) => event.stopPropagation()}>
            <div className="space-y-1 pt-1">
              {stateOptions.map((option) => {
                const active = stateLabel === option.value;
                return (
                  <button
                    key={option.value}
                    onClick={() => {
                      setStateLabel(option.value);
                      onChangeType(option.type);
                      setStatePickerOpen(false);
                    }}
                    className="flex w-full items-center justify-between border-b border-[#EFF1F0] py-4 text-left last:border-b-0"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-[20px] leading-none">{option.icon}</span>
                      <span className="text-[16px] font-medium text-[#171717]">{option.value}</span>
                    </div>
                    <div className={`grid h-5 w-5 place-items-center rounded-full border ${active ? 'border-[#5B86E5] bg-[#5B86E5]' : 'border-[#C9CFCC] bg-white'}`}>
                      {active ? <Check className="h-3.5 w-3.5 text-white" /> : null}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function BloodSugarReportScreen({
  record,
  onBack,
  onDone,
  onOpenHistory,
  onOpenArticle,
  actionLabel = 'Done',
}: {
  record: BloodSugarRecord;
  onBack: () => void;
  onDone: () => void;
  onOpenHistory: () => void;
  onOpenArticle: (article: InfoArticle) => void;
  actionLabel?: string;
}) {
  const recordTypeLabel =
    record.type === 'Before meal'
      ? 'Before eating'
      : record.type === 'After meal'
        ? 'After eating'
        : 'Default';
  const recordTypeIcon = bloodSugarTypeIcon(record.type);
  const chartRecords = seededBsRecords.slice(0, 3).reverse();
  const stateRangeLabel =
    record.state === 'Low'
      ? '<4.0'
      : record.state === 'Normal'
        ? '4.0~5.5'
        : record.state === 'Pre-diabetes'
          ? '5.6~6.9'
          : '>=7.0';
  const gaugeMarkerPercent = Math.max(0, Math.min(100, ((record.unit - 0) / 10) * 100));
  const articleA = infoArticleLookup['sugar-metabolism'];
  const articleB = infoArticleLookup['sugar-type1-vs-type2'];

  return (
    <div className="h-full overflow-y-auto bg-[#F6FAF7]">
      <div className="bg-[#5B86E5] px-[18px] pb-[118px] pt-5 text-white">
        <StatusBar light />
        <div className="mt-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={onBack}>
              <ArrowLeft className="h-6 w-6" />
            </button>
            <div className="text-[22px] font-semibold">Result</div>
          </div>
          <button onClick={onDone} className="text-[16px] font-semibold">
            {actionLabel}
          </button>
        </div>

        <div className="mt-8 flex items-start justify-between gap-4">
          <div>
            <div className="health-value">
              <MetricValue value={record.unit.toFixed(1)} unit="mmol/L" />
            </div>
          </div>
          <div className="pt-2 text-right">
            <div className="flex items-center justify-end gap-2 text-[19px] font-semibold">
              <span className="text-[28px] leading-none">{recordTypeIcon}</span>
              <span>{recordTypeLabel}</span>
            </div>
            <div className="mt-6 text-[17px] font-medium">{record.time.replace(',', '-').replace(' ', ' ')}</div>
          </div>
        </div>
      </div>

      <div className="-mt-[78px] space-y-4 px-[18px] pb-5">
        <div className="rounded-[16px] bg-white p-4 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
          <div className="rounded-[16px] bg-[#FCFDFC] px-5 pb-6 pt-5">
            <div className="text-center text-[22px] font-semibold text-[#5B86E5]">{record.state}</div>
            <div className="mt-4 text-center text-[17px] font-medium text-[#B8B8B8]">{stateRangeLabel}</div>
            <div className="mt-7 px-2">
              <div className="relative h-[24px] rounded-full bg-[linear-gradient(90deg,#3E7BF0_0%,#4AC7FF_18%,#67FF2A_38%,#DFFF3E_55%,#FFB547_75%,#FF3232_100%)]">
                <div
                  className="absolute top-1/2 h-[42px] w-[6px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[2px] border-white bg-[#49D96A] shadow-[0_4px_12px_rgba(0,0,0,0.10)]"
                  style={{ left: `${gaugeMarkerPercent}%` }}
                />
              </div>
              <div className="mt-7 grid grid-cols-3 text-center text-[16px] font-medium text-[#B9B9B9]">
                <span>4.0</span>
                <span>5.5</span>
                <span>7.0</span>
              </div>
            </div>
          </div>
        </div>

        <ExclusiveAdviceCard advice={exclusiveAdviceSets.bloodSugar} className="" />

        <div className="rounded-[16px] bg-white p-4 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
          <div className="text-[16px] font-semibold text-[#171717]">Recommended Reading</div>
          <div className="mt-5 space-y-4">
            <button onClick={() => articleA && onOpenArticle(articleA)} className="flex w-full items-center gap-3 text-left">
              <div className="flex-1 text-[14px] leading-[1.75] text-[#171717]">
                Understanding Glucose Metabolism
              </div>
              {articleA?.imageSrc ? (
                <img src={articleA.imageSrc} alt={articleA.title} className="h-[78px] w-[78px] rounded-[10px] object-cover" />
              ) : (
                <div className="h-[78px] w-[78px] rounded-[10px] bg-[linear-gradient(135deg,#FFE2D9_0%,#F8B79F_100%)]" />
              )}
            </button>
            <button onClick={() => articleB && onOpenArticle(articleB)} className="flex w-full items-center gap-3 text-left">
              <div className="flex-1 text-[14px] leading-[1.75] text-[#171717]">Type 1 vs Type 2 Diabetes</div>
              {articleB?.imageSrc ? (
                <img src={articleB.imageSrc} alt={articleB.title} className="h-[78px] w-[78px] rounded-[10px] object-cover" />
              ) : (
                <div className="h-[78px] w-[78px] rounded-[10px] bg-[linear-gradient(135deg,#FFDCD3_0%,#F29986_100%)]" />
              )}
            </button>
          </div>
        </div>

        <div className="rounded-[16px] bg-white p-4 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
          <div className="flex items-center justify-between">
            <div className="text-[16px] font-semibold text-[#171717]">Trends</div>
            <button onClick={onOpenHistory} className="flex items-center gap-1 text-[14px] font-medium text-[#C1C1C1]">
              <span>History</span>
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
          <div className="mt-4 rounded-[16px] bg-[#FCFDFC] px-4 pb-5 pt-4">
            <div className="grid grid-cols-4 text-[11px] text-[#C3C3C3]">
              <span>12</span>
              <span />
              <span />
              <span className="text-right">9.7</span>
            </div>
            <div className="mt-4 flex h-[182px] items-end justify-around border-b border-dashed border-[#E7E7E7] px-3">
              {chartRecords.map((item, index) => {
                const height = Math.max(62, Math.min(142, item.unit * 14));
                const isAlert = index === 2 || item.state === 'Diabetes' || item.state === 'Pre-diabetes';
                return (
                  <div key={item.id} className="flex flex-col items-center">
                    <div className="mb-2 text-[11px] text-[#B8B8B8]">{item.unit.toFixed(1)}</div>
                    <div className={`relative w-[23px] rounded-t-full ${isAlert ? 'bg-[#FFD9CF]' : 'bg-[#D5F9D5]'}`} style={{ height }}>
                      <div
                        className={`absolute left-1/2 top-[-10px] h-[18px] w-[18px] -translate-x-1/2 rounded-full ${
                          isAlert ? 'bg-[#FF7A4B]' : 'bg-[#0FD52A]'
                        }`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-5 flex justify-around text-[11px] text-[#BABABA]">
              {chartRecords.map((item) => (
                <span key={`bs-report-${item.id}`}>12.20</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BloodSugarHistoryScreen({
  records,
  onBack,
  onAddRecord,
  onOpenRecord,
}: {
  records: BloodSugarRecord[];
  onBack: () => void;
  onAddRecord: () => void;
  onOpenRecord: (id: number) => void;
}) {
  const showEmptyGuide = records.length === 0;

  return (
    <div className="relative h-full overflow-hidden bg-white">
      <div className="h-full overflow-y-auto px-[18px] pb-[104px] pt-5">
        <StatusBar />
        <MeasureTopBar title="History" onBack={onBack} />

        <NativeAdPlaceholder className="mt-4" />

        {records.length > 0 ? (
          <div className="mt-4 space-y-3">
            {records.map((record) => (
              <button
                key={record.id}
                onClick={() => onOpenRecord(record.id)}
                className="w-full rounded-[16px] bg-white p-4 text-left shadow-[0_4px_12px_rgba(0,0,0,0.10)]"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="flex items-baseline gap-1 text-[18px] font-semibold text-[#171717]">
                      <MetricValue value={record.unit.toFixed(1)} unit="mmol/L" />
                    </div>
                    <div className="mt-1 text-[13px] text-[#847C77]">
                      {record.state} ? {record.type}
                    </div>
                    <div className="mt-2 text-[12px] text-[#A39A94]">{record.time}</div>
                  </div>
                  <ChevronRight className="h-5 w-5 text-[#98A09A]" />
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="mt-10 flex flex-col items-center">
            <div className="grid h-[155px] w-[174px] place-items-center rounded-[16px] bg-[#F7FBF8]">
              <div className="text-[48px]">??</div>
            </div>
            <div className="mt-4 text-[20px] text-[#171717]">There are no items.</div>
          </div>
        )}
      </div>

      <div className="absolute inset-x-[18px] bottom-5 z-50">
        <button
          onClick={onAddRecord}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#5B86E5] text-[18px] font-semibold text-white shadow-[0_4px_12px_rgba(0,0,0,0.10)]"
        >
          <Plus className="h-5 w-5" />
          <span>Add Record</span>
        </button>
      </div>

      {showEmptyGuide && (
        <EmptyAddRecordGuide
          message="Add your first Blood Sugar data"
          iconSrc="/home-icons/blood-sugar.png"
        />
      )}
    </div>
  );
}
function BloodSugarHistoryScreenV2({
  records,
  onBack,
  onOpenRecord,
}: {
  records: BloodSugarRecord[];
  onBack: () => void;
  onOpenRecord: (id: number) => void;
}) {
  const [dateModalOpen, setDateModalOpen] = useState(false);
  const [rangeStartDay, setRangeStartDay] = useState<number | null>(1);
  const [rangeEndDay, setRangeEndDay] = useState<number | null>(1);
  const [dateRangeLabel, setDateRangeLabel] = useState('Dec 1,2024-Dec 1,2024');
  const previewStartDay = rangeStartDay ?? 1;
  const previewEndDay = rangeEndDay ?? previewStartDay;
  const rangeMinDay = Math.min(previewStartDay, previewEndDay);
  const rangeMaxDay = Math.max(previewStartDay, previewEndDay);

  const handleRangeSelect = (day: number) => {
    if (rangeStartDay === null || (rangeStartDay !== null && rangeEndDay !== null)) {
      setRangeStartDay(day);
      setRangeEndDay(null);
      return;
    }
    if (day < rangeStartDay) {
      setRangeEndDay(rangeStartDay);
      setRangeStartDay(day);
      return;
    }
    setRangeEndDay(day);
  };

  return (
    <div className="relative h-full overflow-y-auto bg-white px-[18px] pt-5">
      <StatusBar />
      <MeasureTopBar title="History" onBack={onBack} />

      {records.length > 0 ? (
        <div className="mt-7 space-y-4">
          {records.map((record) => (
            <button
              key={record.id}
              onClick={() => onOpenRecord(record.id)}
              className="w-full rounded-[16px] bg-white px-4 py-4 text-left shadow-[0_4px_12px_rgba(0,0,0,0.10)]"
            >
              <div className="flex items-center gap-4">
                <div className="w-[88px] shrink-0 text-center">
                  <div className="health-value text-[#171717]">{record.unit.toFixed(1)}</div>
                  <div className="mt-3 text-[11px] text-[#B7B7B7]">mmol/L</div>
                </div>
                <div className={`h-[112px] w-[5px] shrink-0 rounded-full ${record.state === 'Normal' ? 'bg-[#5B86E5]' : 'bg-[#FF7A4B]'}`} />
                <div className="min-w-0 flex-1">
                  <div className="text-[20px] font-semibold leading-none text-[#171717]">{record.state}</div>
                  <div className="mt-5 flex items-center gap-2">
                    <span className="text-[22px] leading-none">{bloodSugarTypeIcon(record.type)}</span>
                    <span className="text-[15px] font-medium text-[#171717]">{bloodSugarTypeLabel(record.type)}</span>
                  </div>
                  <div className="mt-5 text-[12px] text-[#B7B7B7]">2024-01-01 12:12</div>
                </div>
                <ChevronRight className="h-6 w-6 shrink-0 text-[#BEBEBE]" />
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="mt-10 flex flex-col items-center">
          <div className="grid h-[155px] w-[174px] place-items-center rounded-[16px] bg-[#F7FBF8]">
            <div className="text-[48px]">??</div>
          </div>
          <div className="mt-4 text-[20px] text-[#171717]">There are no items.</div>
        </div>
      )}
    </div>
  );
}

function WaterOverviewScreen({
  total,
  goal,
  records,
  onBack,
  onOpenHistory,
  onOpenReminder,
  cupAmount,
  cupEditOpen,
  draftCupAmount,
  onAddAmount,
  onDecreaseAmount,
  onEditCup,
  onDraftCupAmountChange,
  onCloseCupEdit,
  onSaveCupEdit,
  guideStep,
}: {
  total: number;
  goal: number;
  records: WaterRecord[];
  onBack: () => void;
  onOpenHistory: () => void;
  onOpenReminder: () => void;
  cupAmount: number;
  cupEditOpen: boolean;
  draftCupAmount: string;
  onAddAmount: (amount: number) => void;
  onDecreaseAmount: (amount: number) => void;
  onEditCup: () => void;
  onDraftCupAmountChange: (value: string) => void;
  onCloseCupEdit: () => void;
  onSaveCupEdit: () => void;
  guideStep: 'drink' | 'alarm' | 'done';
}) {
  const percent = Math.max(0, Math.min(100, Math.round((total / goal) * 100)));
  const waterFillRatio = goal > 0 ? Math.max(0, Math.min(1, total / goal)) : 0;
  const minWaterHeight = 132;
  const maxWaterHeight = 800;
  const waterHeight = Math.round(minWaterHeight + (maxWaterHeight - minWaterHeight) * waterFillRatio);
  const lastDrink = records[0] ? `${Math.abs(Number(records[0].incrementValue))}ml` : '-- ml';
  const drinkCount = cupAmount > 0 ? Math.ceil(total / cupAmount) : 0;
  const showDrinkGuide = guideStep === 'drink' && total === 0;
  const showAlarmGuide = guideStep === 'alarm';

  return (
    <div className="relative h-full overflow-hidden bg-[#F7FBFF]">
      <StatusBar />
      <div className="relative h-full overflow-hidden px-[18px] pt-5">
        <div className="relative z-10 mt-[30px] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="grid h-8 w-8 place-items-center">
              <ArrowLeft className="h-6 w-6 stroke-[2.4] text-[#171717]" />
            </button>
            <div className="text-[20px] font-semibold text-[#171717]">Water</div>
          </div>
          <div className="relative">
            <button onClick={onOpenReminder} className="grid h-8 w-8 place-items-center text-[#171717]">
              <Bell className="h-6 w-6" />
            </button>
            {showAlarmGuide ? (
              <div className="absolute right-0 top-[42px] z-20 w-[138px] rounded-[14px] bg-white px-3 py-2 text-center text-[12px] font-medium text-[#171717] shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
                <div className="absolute -top-[6px] right-[14px] h-3 w-3 rotate-45 bg-white" />
                Set alarm here
              </div>
            ) : null}
          </div>
        </div>

        <motion.div
          className="absolute inset-x-0 bottom-0 rounded-t-[44px] bg-[#B9D9F8]"
          animate={{ height: `${waterHeight}px` }}
          transition={{ type: 'spring', stiffness: 90, damping: 18 }}
        >
          <motion.div
            className="absolute inset-x-[-10%] top-[-18px] h-10 rounded-[100%] bg-[#DDEEFF]"
            animate={{ x: ['0%', '6%', '0%'] }}
            transition={{ repeat: Infinity, duration: 5.5, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute inset-x-[-6%] top-[-8px] h-8 rounded-[100%] bg-[#CFE5FF]"
            animate={{ x: ['0%', '-5%', '0%'] }}
            transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
          />
        </motion.div>

        <div className="relative z-10 mt-10 text-center">
          <div className="text-[50px] font-bold leading-none text-[#171717]">{total}</div>
          <div className="mt-2 text-[18px] font-medium text-[#171717]">ml</div>
        </div>

        <div className="relative z-10 mt-6 rounded-[16px] bg-white px-4 pb-4 pt-5 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
          <div className="space-y-4 text-[12px] text-[#171717]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="grid h-5 w-5 place-items-center rounded-md bg-[#EAFBFE] text-[#45BBD6]">🥛</div>
                <span>Daily Goal:</span>
              </div>
              <button onClick={onEditCup} className="flex items-center gap-1 text-[#171717]">
                <span>{goal}ml</span>
                <span className="text-[#8FA3B2]">Edit</span>
              </button>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="grid h-5 w-5 place-items-center rounded-md bg-[#EAFBFE] text-[#45BBD6]">🥛</div>
                <span>Last Drink:</span>
              </div>
              <span>{lastDrink}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="grid h-5 w-5 place-items-center rounded-md bg-[#EAFBFE] text-[#45BBD6]">🥛</div>
                <span>Number:</span>
              </div>
              <span>{drinkCount}Cup</span>
            </div>
          </div>

          <button onClick={onOpenHistory} className="mt-3 flex w-full items-center justify-center gap-1 text-[12px] text-[#6F6F6F]">
            <span>History</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="relative z-10 mt-[230px] flex items-end justify-between">
          <div className="rounded-[8px] bg-white px-1.5 py-1 text-[10px] font-semibold text-[#6E7A86] shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
            {percent}%
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-5 z-10 bg-transparent px-[18px]">
          {total === 0 && (
            <div className="mx-auto mb-3 flex w-[180px] items-center gap-2 rounded-[12px] bg-white px-3 py-2 text-[10px] text-[#171717] shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
              <div className="grid h-6 w-6 place-items-center rounded-md bg-[#EAFBFE] text-[#45BBD6]">🥛</div>
              <span>Tap Here to record yourfirst drink today!</span>
            </div>
          )}

          <div className="flex items-end justify-center gap-7">
            <button onClick={() => onDecreaseAmount(cupAmount)} className="grid h-11 w-11 place-items-center rounded-full bg-white text-[#7DAAF0] shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
              <span className="text-[28px] leading-none">-</span>
            </button>
            <button onClick={() => onAddAmount(cupAmount)} className="grid h-[52px] w-[52px] place-items-center rounded-[8px] bg-[#5E8FEA] text-white shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
              <Plus className="h-7 w-7" />
            </button>
            <button onClick={onEditCup} className="text-center">
              <div className="grid h-11 w-11 place-items-center rounded-full bg-white text-[#45BBD6] shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
                🥛
              </div>
              <div className="mt-1 text-[10px] text-[#6F6F6F]">{cupAmount}ml</div>
            </button>
          </div>
        </div>
      </div>

      {cupEditOpen && (
        <div className="absolute inset-0 z-[130] bg-black/18">
          <div className="absolute bottom-8 left-1/2 w-[238px] -translate-x-1/2 rounded-[14px] bg-white p-4 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
            <div className="text-[14px] text-[#A0A0A0]">Edit</div>
            <input
              value={draftCupAmount}
              onChange={(event) => onDraftCupAmountChange(event.target.value.replace(/[^\d]/g, ''))}
              className="mt-3 w-full rounded-[8px] border border-[#E9ECEB] px-3 py-3 text-[16px] text-[#171717] outline-none"
            />
            <div className="mt-4 flex gap-3">
              <button onClick={onCloseCupEdit} className="flex-1 rounded-full border border-[#5B86E5] px-3 py-2 text-[12px] font-medium text-[#5B86E5]">
                Cancel
              </button>
              <button onClick={onSaveCupEdit} className="flex-1 rounded-full bg-[#5B86E5] px-3 py-2 text-[12px] font-medium text-white">
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function WaterHistoryScreen({
  records,
  onBack,
  selectMode,
  selectedIds,
  onToggleSelectMode,
  onSelectAll,
  onToggleRecord,
  onDeleteRecord,
  onEditRecord,
  onDeleteSelected,
}: {
  records: WaterRecord[];
  onBack: () => void;
  selectMode: boolean;
  selectedIds: number[];
  onToggleSelectMode: () => void;
  onSelectAll: () => void;
  onToggleRecord: (id: number) => void;
  onDeleteRecord: (id: number) => void;
  onEditRecord: (id: number, amount: number) => void;
  onDeleteSelected: () => void;
}) {
  const [dateModalOpen, setDateModalOpen] = useState(false);
  const [cupEditOpen, setCupEditOpen] = useState(false);
  const [draftCupAmount, setDraftCupAmount] = useState('200');
  const [editingRecordId, setEditingRecordId] = useState<number | null>(null);
  const [deleteSelectedConfirmOpen, setDeleteSelectedConfirmOpen] = useState(false);
  const [pendingDeleteRecordId, setPendingDeleteRecordId] = useState<number | null>(null);
  const [rangeStartDay, setRangeStartDay] = useState<number | null>(1);
  const [rangeEndDay, setRangeEndDay] = useState<number | null>(1);
  const [dateRangeLabel, setDateRangeLabel] = useState('Dec 1,2024-Dec 1,2024');
  const previewStartDay = rangeStartDay ?? 1;
  const previewEndDay = rangeEndDay ?? previewStartDay;
  const rangeMinDay = Math.min(previewStartDay, previewEndDay);
  const rangeMaxDay = Math.max(previewStartDay, previewEndDay);

  const openEditModal = (recordId: number) => {
    setEditingRecordId(recordId);
    setDraftCupAmount('200');
    setCupEditOpen(true);
  };

  const saveEditedRecord = () => {
    if (editingRecordId === null) {
      return;
    }
    onEditRecord(editingRecordId, Math.max(0, Number(draftCupAmount) || 200));
    setCupEditOpen(false);
    setEditingRecordId(null);
  };

  const handleCloseCupEdit = () => {
    setCupEditOpen(false);
    setEditingRecordId(null);
  };

  const handleRangeSelect = (day: number) => {
    if (rangeStartDay === null || (rangeStartDay !== null && rangeEndDay !== null)) {
      setRangeStartDay(day);
      setRangeEndDay(null);
      return;
    }
    if (day < rangeStartDay) {
      setRangeEndDay(rangeStartDay);
      setRangeStartDay(day);
      return;
    }
    setRangeEndDay(day);
  };

  return (
    <div className="relative h-full overflow-y-auto bg-white px-[18px] pt-5">
      <StatusBar />
      <div className="mt-[30px] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={selectMode ? onToggleSelectMode : onBack} className="grid h-8 w-8 place-items-center">
            {selectMode ? (
              <X className="h-6 w-6 stroke-[2.4] text-[#171717]" />
            ) : (
              <ArrowLeft className="h-6 w-6 stroke-[2.4] text-[#171717]" />
            )}
          </button>
          <div className="text-[20px] font-semibold text-[#171717]">{selectMode ? `(${selectedIds.length}/${records.length})` : 'History'}</div>
        </div>
        {selectMode ? (
          <div className="flex items-center gap-3">
            <button onClick={onSelectAll} className="text-[12px] font-medium text-[#5B86E5]">Select All</button>
            <button onClick={() => setDeleteSelectedConfirmOpen(true)} className="text-[#FF4C4C]" aria-label="Delete selected">
              <TrashIcon />
            </button>
          </div>
        ) : (
          <button onClick={onToggleSelectMode} className="text-[12px] font-medium text-[#5B86E5]">
            Select
          </button>
        )}
      </div>

      <button onClick={() => setDateModalOpen(true)} className="mt-4 flex h-9 w-full items-center justify-between rounded-full bg-[#F8F8F8] px-4 text-[12px] text-[#171717]">
        <span>{dateRangeLabel}</span>
        <Filter className="h-3.5 w-3.5" />
      </button>

      {records.length > 0 ? (
        <>
          <NativeAdPlaceholder className="mt-4" />
          <div className="mt-4 space-y-3">
            {records.map((record) => (
              <div
                key={record.id}
                className="flex items-center justify-between rounded-[16px] bg-white p-4 shadow-[0_4px_12px_rgba(0,0,0,0.10)]"
              >
                <div className="flex items-center gap-3">
                  <div className="grid h-12 w-12 place-items-center rounded-full bg-[#EAFBFE] text-[#45BBD6]">W</div>
                  <div>
                    <div className="text-[16px] font-semibold text-[#171717]">{Math.abs(Number(record.incrementValue))}ml</div>
                    <div className="mt-1 text-[10px] text-[#B6B6B6]">{record.time}</div>
                  </div>
                </div>
                {selectMode ? (
                  <button
                    onClick={() => onToggleRecord(record.id)}
                    className={`grid h-6 w-6 place-items-center rounded-full border ${
                      selectedIds.includes(record.id) ? 'border-[#5B86E5] bg-[#5B86E5] text-white' : 'border-[#C6C6C6] bg-white text-transparent'
                    }`}
                  >
                    <Check className="h-4 w-4 stroke-[3]" />
                  </button>
                ) : (
                  <div className="flex items-center gap-2 text-[#6A6A6A]">
                    <button onClick={() => openEditModal(record.id)} title="Edit amount" aria-label="Edit amount" className="grid h-6 w-6 place-items-center text-[#171717]">
                      <Pencil className="h-[18px] w-[18px] stroke-[2.2]" />
                    </button>
                    <button onClick={() => setPendingDeleteRecordId(record.id)} title="Delete">
                      <TrashIcon />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="flex min-h-[660px] flex-col pt-[150px]">
          <div className="flex flex-1 flex-col items-center">
            <img src="/empty-state-water-history.png" alt="Empty state" className="h-[320px] w-[320px] object-contain" draggable={false} />
            <div className="mt-4 text-center text-[22px] font-semibold leading-[1.15] text-[#171717]">There are no items.</div>
          </div>
          <div className="mt-10 pb-8">
            <WaterHistoryEmptyAdCard />
          </div>
        </div>
      )}

      {dateModalOpen && (
        <div className="absolute inset-0 z-[130] bg-black/35 px-3 pt-[148px]">
          <div className="overflow-hidden rounded-[16px] bg-white shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
            <div className="border-b border-[#D7D7D7] px-6 py-5">
              <div className="text-[18px] font-medium text-[#171717]">Select dates</div>
              <div className="mt-8 text-[18px] font-medium text-[#3A3A3A]">Dec {previewStartDay}, 2024 - Dec {previewEndDay}, 2024</div>
            </div>

            <div className="max-h-[470px] overflow-y-auto px-6 pt-6">
              <div className="grid grid-cols-7 text-center text-[16px] font-medium text-[#171717]">
                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((label) => (
                  <div key={label}>{label}</div>
                ))}
              </div>

              <div className="mt-8">
                <div className="text-[16px] font-medium text-[#171717]">December 2024</div>
                <div className="mt-6 grid grid-cols-7 gap-y-3">
                  {[1, 2, 3, 4, 5, 6, 7].map((day) => (
                    <TrackerCalendarDay key={`water-dec-${day}`} day={day} rangeMinDay={rangeMinDay} rangeMaxDay={rangeMaxDay} startDay={rangeStartDay} endDay={rangeEndDay} onSelect={handleRangeSelect} />
                  ))}
                  {[8, 9, 10, 11, 12, 13, 14].map((day) => (
                    <TrackerCalendarDay key={`water-dec-${day}`} day={day} rangeMinDay={rangeMinDay} rangeMaxDay={rangeMaxDay} startDay={rangeStartDay} endDay={rangeEndDay} onSelect={handleRangeSelect} />
                  ))}
                  {[15, 16, 17, 18, 19, 20, 21].map((day) => (
                    <TrackerCalendarDay key={`water-dec-${day}`} day={day} rangeMinDay={rangeMinDay} rangeMaxDay={rangeMaxDay} startDay={rangeStartDay} endDay={rangeEndDay} onSelect={handleRangeSelect} />
                  ))}
                  {[22, 23, 24, 25, 26, 27, 28].map((day) => (
                    <TrackerCalendarDay key={`water-dec-${day}`} day={day} rangeMinDay={rangeMinDay} rangeMaxDay={rangeMaxDay} startDay={rangeStartDay} endDay={rangeEndDay} onSelect={handleRangeSelect} />
                  ))}
                  {[29, 30, 31].map((day) => (
                    <TrackerCalendarDay key={`water-dec-${day}`} day={day} rangeMinDay={rangeMinDay} rangeMaxDay={rangeMaxDay} startDay={rangeStartDay} endDay={rangeEndDay} onSelect={handleRangeSelect} />
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-10 border-t border-[#D7D7D7] bg-white px-8 py-5 text-[18px] font-medium text-[#53C57B]">
              <button onClick={() => setDateModalOpen(false)}>Cancel</button>
              <button onClick={() => { setDateRangeLabel(`Dec ${previewStartDay},2024-Dec ${previewEndDay},2024`); setDateModalOpen(false); }}>OK</button>
            </div>
          </div>
        </div>
      )}

      {cupEditOpen && (
        <div className="absolute inset-0 z-[140] flex items-center justify-center bg-black/35 px-[18px]">
          <div className="w-[324px] rounded-[16px] bg-white px-5 py-6 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
            <input
              value={draftCupAmount}
              onChange={(event) => setDraftCupAmount(event.target.value.replace(/[^\d]/g, '').slice(0, 4))}
              className="w-full rounded-[12px] border border-[#E5E5E5] px-4 py-3 text-center text-[18px] font-medium text-[#171717] outline-none"
              inputMode="numeric"
            />
            <div className="mt-6 flex items-center justify-between gap-3">
              <button onClick={handleCloseCupEdit} className="h-12 w-[131px] rounded-[30px] border border-[#44B77A] text-[18px] font-semibold text-[#44B77A]">
                Cancel
              </button>
              <button onClick={saveEditedRecord} className="h-12 w-[131px] rounded-[30px] bg-[#5B86E5] text-[18px] font-semibold text-white">
                OK
              </button>
            </div>
          </div>
        </div>
      )}

      {deleteSelectedConfirmOpen && (
        <div className="absolute inset-0 z-[140] flex items-center justify-center bg-black/50 px-[18px]">
          <div className="flex h-[280px] w-[324px] flex-col rounded-[16px] bg-white px-[18px] py-8 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
            <div className="text-center text-[18px] font-semibold leading-[1.2] text-[#171717]">Tips</div>
            <div className="mt-[46px] px-2 text-center text-[18px] font-medium leading-[1.5] text-[#171717]">
              Are you sure to delete the select item?
            </div>
            <div className="mt-auto flex items-center justify-between">
              <button
                type="button"
                onClick={() => setDeleteSelectedConfirmOpen(false)}
                className="h-12 w-[131px] rounded-[30px] border border-[#44B77A] text-[18px] font-semibold text-[#44B77A]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setDeleteSelectedConfirmOpen(false);
                  onDeleteSelected();
                }}
                className="h-12 w-[131px] rounded-[30px] bg-[#5B86E5] text-[18px] font-semibold text-white"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}

      {pendingDeleteRecordId !== null && (
        <div className="absolute inset-0 z-[140] flex items-center justify-center bg-black/50 px-[18px]">
          <div className="flex h-[280px] w-[324px] flex-col rounded-[16px] bg-white px-[18px] py-8 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
            <div className="text-center text-[18px] font-semibold leading-[1.2] text-[#171717]">Tips</div>
            <div className="mt-[46px] px-2 text-center text-[18px] font-medium leading-[1.5] text-[#171717]">
              Are you sure to delete the select item?
            </div>
            <div className="mt-auto flex items-center justify-between">
              <button
                type="button"
                onClick={() => setPendingDeleteRecordId(null)}
                className="h-12 w-[131px] rounded-[30px] border border-[#44B77A] text-[18px] font-semibold text-[#44B77A]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onDeleteRecord(pendingDeleteRecordId);
                  setPendingDeleteRecordId(null);
                }}
                className="h-12 w-[131px] rounded-[30px] bg-[#5B86E5] text-[18px] font-semibold text-white"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function WaterOverviewScreenV2({
  total,
  goal,
  records,
  onBack,
  onOpenHistory,
  onOpenReminder,
  cupAmount,
  cupEditOpen,
  draftCupAmount,
  goalEditOpen,
  draftGoalAmount,
  onAddAmount,
  onDecreaseAmount,
  onEditCup,
  onEditGoal,
  onDraftCupAmountChange,
  onDraftGoalAmountChange,
  onCloseCupEdit,
  onCloseGoalEdit,
  onSaveCupEdit,
  onSaveGoalEdit,
  guideStep,
}: {
  total: number;
  goal: number;
  records: WaterRecord[];
  onBack: () => void;
  onOpenHistory: () => void;
  onOpenReminder: () => void;
  cupAmount: number;
  cupEditOpen: boolean;
  draftCupAmount: string;
  goalEditOpen: boolean;
  draftGoalAmount: string;
  onAddAmount: (amount: number) => void;
  onDecreaseAmount: (amount: number) => void;
  onEditCup: () => void;
  onEditGoal: () => void;
  onDraftCupAmountChange: (value: string) => void;
  onDraftGoalAmountChange: (value: string) => void;
  onCloseCupEdit: () => void;
  onCloseGoalEdit: () => void;
  onSaveCupEdit: () => void;
  onSaveGoalEdit: () => void;
  guideStep: 'drink' | 'alarm' | 'done';
}) {
  const percent = Math.max(0, Math.min(100, Math.round((total / goal) * 100)));
  const waterFillRatio = goal > 0 ? Math.max(0, Math.min(1, total / goal)) : 0;
  const minWaterHeight = 270;
  const maxWaterHeight = 800;
  const waterHeight = Math.round(minWaterHeight + (maxWaterHeight - minWaterHeight) * waterFillRatio);
  const waterSurfaceTop = `calc(100% - ${waterHeight}px + 5px)`;
  const lastDrink = records[0] ? `${Math.abs(Number(records[0].incrementValue))}ml` : '--ml';
  const drinkCount = cupAmount > 0 ? Math.ceil(total / cupAmount) : 0;
  const showDrinkGuide = guideStep === 'drink' && total === 0;
  const showAlarmGuide = guideStep === 'alarm';

  return (
    <div className="relative h-full overflow-hidden bg-white">
      <StatusBar />
      <div className="relative h-full overflow-hidden px-[18px] pt-5">
        <div className="relative z-20 mt-[26px] flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="grid h-8 w-8 place-items-center">
              <ArrowLeft className="h-8 w-8 stroke-[2.5] text-[#171717]" />
            </button>
            <div className="text-[20px] font-semibold tracking-[-0.02em] text-[#171717]">Water Reminder</div>
          </div>
          <div className="relative">
            <button onClick={onOpenReminder} className="grid h-8 w-8 place-items-center text-[#171717]">
              <AlarmClock className="h-8 w-8 stroke-[2.1]" />
            </button>
            {showAlarmGuide ? (
              <div className="absolute right-[-10px] top-[58px] z-20 w-[200px] rounded-[20px] bg-white px-5 py-4 shadow-[0_8px_20px_rgba(0,0,0,0.16)]">
                <div className="absolute right-[36px] top-[-10px] h-5 w-5 rotate-45 rounded-[4px] bg-white" />
                <div className="flex items-center gap-4">
                  <div className="grid h-12 w-12 place-items-center rounded-full bg-[#FFE4EA] text-[#E87994]"><AlarmClock className="h-7 w-7 stroke-[2.2]" /></div>
                  <span className="text-[18px] font-medium text-[#171717]">Set alarm here</span>
                </div>
              </div>
            ) : null}
          </div>
        </div>

        <div className="relative z-20 mt-[92px] flex items-baseline justify-center text-[#171717]">
          <span className="text-[64px] font-semibold leading-none tracking-[-0.04em]">{total}</span>
          <span className="ml-2 text-[22px] font-semibold leading-none">ml</span>
        </div>

        <div className="relative z-20 mt-[52px] rounded-[20px] bg-white px-6 pb-4 pt-5 shadow-[0_4px_18px_rgba(0,0,0,0.08)]">
          <div className="space-y-7">
            {[
              { label: 'Daily Goal:', value: `${goal}ml`, action: true },
              { label: 'Last Drink:', value: lastDrink, action: false },
              { label: 'Number:', value: drinkCount, unit: 'Cup', action: false },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <img src="/home-icons/hydrate.png" alt="" className="h-10 w-10 object-contain" draggable={false} />
                  <span className="text-[18px] font-medium text-[#171717]">{item.label}</span>
                </div>
                {item.action ? (
                  <button onClick={onEditGoal} className="flex items-center gap-2 text-[18px] font-medium text-[#171717]">
                    <span>{item.value}</span>
                    <Pencil className="h-6 w-6 text-[#171717]" />
                  </button>
                ) : item.unit ? (
                  <span className="flex items-baseline gap-0.5 text-[#171717]">
                    <span className="health-value">{item.value}</span>
                    <span className="text-[18px] font-medium leading-none">{item.unit}</span>
                  </span>
                ) : (
                  <span className="text-[18px] font-medium text-[#171717]">{item.value}</span>
                )}
              </div>
            ))}
          </div>

          <div className="mt-5 h-px bg-[#EDEDED]" />

          <button onClick={onOpenHistory} className="mt-4 flex w-full items-center justify-center gap-1 text-[18px] font-medium text-[#171717]">
            <span>History</span>
            <ChevronRight className="h-6 w-6 text-[#B3B3B3]" />
          </button>
        </div>

        <motion.div
          className="absolute inset-x-0 bottom-0 overflow-hidden bg-[#B8D8FB]"
          animate={{ height: `${waterHeight}px` }}
          transition={{ type: 'spring', stiffness: 90, damping: 18 }}
        >
          <motion.div
            className="absolute inset-x-[-8%] top-[-12px] h-[30px] rounded-[100%] bg-[#D9E9FE]"
            animate={{ x: ['0%', '4%', '0%'] }}
            transition={{ repeat: Infinity, duration: 5.2, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute inset-x-[-6%] top-[4px] h-[24px] rounded-[100%] bg-[#C8DEFC]"
            animate={{ x: ['0%', '-3%', '0%'] }}
            transition={{ repeat: Infinity, duration: 4.3, ease: 'easeInOut' }}
          />
        </motion.div>

        <div className="absolute left-[14px] z-20 rounded-[12px] bg-white px-4 py-3 shadow-[0_4px_12px_rgba(0,0,0,0.10)]" style={{ top: waterSurfaceTop }}>
          <div className="text-[18px] font-semibold text-[#171717]">{percent}%</div>
          <div className="absolute left-1/2 top-full h-4 w-4 -translate-x-1/2 -translate-y-2 rotate-45 rounded-[4px] bg-white" />
        </div>

        {showDrinkGuide ? (
          <div className="absolute bottom-[198px] left-1/2 z-20 flex w-[204px] -translate-x-1/2 items-center gap-3 rounded-[14px] bg-white px-4 py-4 shadow-[0_6px_18px_rgba(0,0,0,0.14)]">
            <img src="/home-icons/hydrate.png" alt="" className="h-12 w-12 object-contain" draggable={false} />
            <div className="text-[14px] font-medium leading-[1.35] text-[#171717]">Tap Here to record yourfirst drink today!</div>
            <div className="absolute left-1/2 top-full h-5 w-5 -translate-x-1/2 -translate-y-2 rotate-45 rounded-[4px] bg-white" />
          </div>
        ) : null}

        <div className="absolute inset-x-0 bottom-[57px] z-20 px-[46px]">
          <div className="flex items-center justify-between">
          <div className="flex flex-col items-center">
            <button onClick={() => onDecreaseAmount(cupAmount)} className="grid h-[62px] w-[62px] place-items-center rounded-full bg-white text-[#7DAAF0] shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
              <Minus className="h-8 w-8 stroke-[2.6]" />
            </button>
            <div className="mt-3 h-[27px]" />
          </div>

          <div className="flex flex-col items-center">
            <button
              onClick={() => onAddAmount(cupAmount)}
              className="relative grid h-[108px] w-[88px] place-items-center overflow-hidden bg-white shadow-[0_4px_12px_rgba(0,0,0,0.10)]"
              style={{ clipPath: 'polygon(8% 0%, 92% 0%, 74% 100%, 26% 100%)' }}
            >
              <div
                className="relative grid h-[86px] w-[70px] place-items-center overflow-hidden bg-[#5E8FEA] text-white"
                style={{ clipPath: 'polygon(14% 0%, 86% 0%, 76% 100%, 24% 100%)' }}
              >
                <div className="absolute -top-[13px] h-[26px] w-[58px] rounded-[50%] bg-white/20" />
                <Plus className="relative z-10 h-10 w-10 stroke-[2.8]" />
              </div>
            </button>
          </div>

          <div className="flex flex-col items-center">
            <button onClick={onEditCup} className="grid h-[62px] w-[62px] place-items-center rounded-full bg-white shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
              <img src="/home-icons/hydrate.png" alt="Cup amount" className="h-10 w-10 object-contain" draggable={false} />
            </button>
            <div className="mt-3 text-[18px] font-medium text-[#5E8FEA]">{cupAmount}ml</div>
          </div>
          </div>
        </div>
      </div>

      {cupEditOpen && (
        <div className="absolute inset-0 z-[130] flex items-center justify-center bg-black/18 px-5">
          <div className="w-[238px] rounded-[14px] bg-white p-4 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
            <input
              value={draftCupAmount}
              onChange={(event) => onDraftCupAmountChange(event.target.value.replace(/[^\d]/g, ''))}
              className="w-full rounded-[8px] border border-[#E9ECEB] px-3 py-3 text-[16px] text-[#171717] outline-none"
            />
            <div className="mt-4 flex gap-3">
              <button onClick={onCloseCupEdit} className="flex-1 rounded-full border border-[#5B86E5] px-3 py-2 text-[12px] font-medium text-[#5B86E5]">
                Cancel
              </button>
              <button onClick={onSaveCupEdit} className="flex-1 rounded-full bg-[#5B86E5] px-3 py-2 text-[12px] font-medium text-white">
                OK
              </button>
            </div>
          </div>
        </div>
      )}

      {goalEditOpen && (
        <div className="absolute inset-0 z-[130] flex items-center justify-center bg-black/18 px-5">
          <div className="w-[238px] rounded-[14px] bg-white p-4 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
            <input
              value={draftGoalAmount}
              onChange={(event) => onDraftGoalAmountChange(event.target.value.replace(/[^\d]/g, ''))}
              className="w-full rounded-[8px] border border-[#E9ECEB] px-3 py-3 text-[16px] text-[#171717] outline-none"
            />
            <div className="mt-4 flex gap-3">
              <button onClick={onCloseGoalEdit} className="flex-1 rounded-full border border-[#5B86E5] px-3 py-2 text-[12px] font-medium text-[#5B86E5]">
                Cancel
              </button>
              <button onClick={onSaveGoalEdit} className="flex-1 rounded-full bg-[#5B86E5] px-3 py-2 text-[12px] font-medium text-white">
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function WaterReminderScreenV2({
  items,
  onBack,
  onToggleItem,
  onSaveItem,
  onDeleteItem,
}: {
  items: WaterReminderCard[];
  onBack: () => void;
  onToggleItem: (id: number) => void;
  onSaveItem: (item: WaterReminderCard) => void;
  onDeleteItem: (id: number) => void;
}) {
  const weekdayLabels = ['MON', 'TUS', 'WED', 'THU', 'FRI', 'SAT', 'SUN'] as const;
  const [draftItem, setDraftItem] = useState<WaterReminderCard | null>(null);

  const openEditor = (item: WaterReminderCard) => {
    setDraftItem({ ...item });
  };

  const closeEditor = () => {
    setDraftItem(null);
  };

  const shiftDraftTime = (part: 'hour' | 'minute', direction: 1 | -1) => {
    if (!draftItem) return;
    const [hour, minute] = draftItem.time.split(':').map(Number);
    const nextHour = part === 'hour' ? (hour + direction + 24) % 24 : hour;
    const nextMinute = part === 'minute' ? (minute + direction + 60) % 60 : minute;
    setDraftItem({
      ...draftItem,
      time: `${String(nextHour).padStart(2, '0')}:${String(nextMinute).padStart(2, '0')}`,
    });
  };

  const toggleDraftDay = (day: string) => {
    if (!draftItem) return;
    setDraftItem({
      ...draftItem,
      dayList: draftItem.dayList.includes(day)
        ? draftItem.dayList.filter((item) => item !== day)
        : [...draftItem.dayList, day],
    });
  };

  const saveDraft = () => {
    if (!draftItem) return;
    onSaveItem(draftItem);
    setDraftItem(null);
  };

  const deleteDraft = () => {
    if (!draftItem) return;
    onDeleteItem(draftItem.id);
    setDraftItem(null);
  };

  return (
    <div className="relative h-full bg-[#F8F8F8]">
      <div className="h-full overflow-y-auto px-[18px] pt-5">
        <StatusBar />
        <div className="mt-[30px] flex items-center gap-3">
          <button onClick={onBack} className="grid h-7 w-7 place-items-center">
            <ArrowLeft className="h-5 w-5 stroke-[2.3] text-[#171717]" />
          </button>
          <div className="text-[16px] font-semibold text-[#171717]">Reminder</div>
        </div>

        <div className="mt-12 space-y-4 pb-8">
          {items.map((item) => (
            <button
              key={item.id}
              onClick={() => openEditor(item)}
              className="block w-full rounded-[18px] border border-[#EAF0F7] bg-white px-4 py-4 text-left shadow-[0_8px_20px_rgba(74,116,180,0.08)]"
            >
              <div className="flex items-center gap-3">
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[14px] font-medium leading-none text-[#596579]">{item.label}</div>
                  <div className="mt-2 flex items-baseline gap-2">
                    <div className="health-value text-[#171717]">{item.time}</div>
                    <div className="truncate text-[12px] font-medium text-[#9AA8B8]">{item.dayList.join(', ')}</div>
                  </div>
                </div>

                <button
                  onClick={(event) => {
                    event.stopPropagation();
                    onToggleItem(item.id);
                  }}
                  className={`h-7 w-[46px] shrink-0 rounded-full p-[2px] transition-colors ${item.enabled ? 'bg-[#5B86E5]' : 'bg-[#C4C7CB]'}`}
                  aria-label={item.enabled ? 'Turn reminder off' : 'Turn reminder on'}
                >
                  <div className={`h-[24px] w-[24px] rounded-full bg-white shadow-[0_4px_12px_rgba(0,0,0,0.10)] transition-transform ${item.enabled ? 'translate-x-[18px]' : 'translate-x-0'}`} />
                </button>
              </div>
            </button>
          ))}
        </div>
      </div>

      {draftItem && (
        <div className="absolute inset-0 z-[130] flex items-end bg-black/40">
          <div className="w-full rounded-t-[28px] bg-white px-6 pb-8 pt-7 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-[18px] font-semibold leading-[1.2] text-[#171717]">Reminder for Water Reminder</h3>
              <button onClick={deleteDraft} className="text-[#FF4C4C]" aria-label="Delete reminder">
                <TrashIcon />
              </button>
            </div>

            <div className="mt-8 flex items-center justify-center gap-5">
              {(['hour', 'minute'] as const).map((part) => {
                const value = part === 'hour' ? Number(draftItem.time.split(':')[0]) : Number(draftItem.time.split(':')[1]);
                const max = part === 'hour' ? 24 : 60;
                const prev = (value + max - 1) % max;
                const next = (value + 1) % max;

                return (
                  <div key={part} className="flex h-[148px] w-[140px] flex-col items-center justify-between rounded-[16px] bg-[#F0F6F4] px-5 py-4">
                    <button onClick={() => shiftDraftTime(part, -1)} className="text-[16px] text-[#9CA3A6]">
                      {String(prev).padStart(2, '0')}
                    </button>
                    <div className="h-px w-[52px] bg-[#D8DEDA]" />
                    <button onClick={() => shiftDraftTime(part, 1)} className="text-[24px] font-semibold text-[#171717]">
                      {String(value).padStart(2, '0')}
                    </button>
                    <div className="h-px w-[52px] bg-[#D8DEDA]" />
                    <button onClick={() => shiftDraftTime(part, 1)} className="text-[16px] text-[#9CA3A6]">
                      {String(next).padStart(2, '0')}
                    </button>
                  </div>
                );
              })}
              <div className="pb-2 text-[28px] text-[#171717]">:</div>
            </div>

            <div className="mt-10 text-[16px] font-medium text-[#171717]">Repeat</div>
            <div className="mt-5 grid grid-cols-7 gap-3 text-center">
              {weekdayLabels.map((day) => {
                const active = draftItem.dayList.includes(day);
                return (
                  <button key={day} onClick={() => toggleDraftDay(day)} className="flex flex-col items-center gap-3">
                    <span className="text-[14px] font-medium text-[#171717]">{day}</span>
                    <span
                      className={`grid h-9 w-9 place-items-center rounded-full border ${
                        active ? 'border-[#5B86E5] bg-[#5B86E5] text-white' : 'border-[#8B8F94] bg-white text-transparent'
                      }`}
                    >
                      <Check className="h-5 w-5 stroke-[3]" />
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex gap-4">
              <button onClick={closeEditor} className="flex-1 rounded-full border border-[#5B86E5] px-4 py-4 text-[16px] font-semibold text-[#5B86E5]">
                Cancel
              </button>
              <button onClick={saveDraft} className="flex-1 rounded-full bg-[#5B86E5] px-4 py-4 text-[16px] font-semibold text-white">
                Add
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function GeneralReminderScreen({
  enabled,
  entries,
  onBack,
  onToggle,
  onToggleEntry,
  onDeleteEntry,
  onSaveEntry,
}: {
  enabled: boolean;
  entries: ReminderEntry[];
  onBack: () => void;
  onToggle: () => void;
  onToggleEntry: (id: number) => void;
  onDeleteEntry: (id: number) => void;
  onSaveEntry: (entry: ReminderEntry) => void;
}) {
  const [draftEntry, setDraftEntry] = useState<ReminderEntry | null>(null);
  const [isNewReminder, setIsNewReminder] = useState(false);
  const [addReminderPickerOpen, setAddReminderPickerOpen] = useState(false);
  const [selectedNewReminderType, setSelectedNewReminderType] = useState<Exclude<ReminderType, 'Hydrate'>>('Blood Pressure');
  const reminderCounts = reminderTypeOptions.map((type) => ({
    type,
    count: entries.filter((entry) => entry.type === type && entry.enabled).length,
  }));

  const openDraft = (entry: ReminderEntry, isNew = false) => {
    setDraftEntry({ ...entry });
    setIsNewReminder(isNew);
  };

  const closeSheet = () => {
    setDraftEntry(null);
    setIsNewReminder(false);
  };

  const persistDraft = () => {
    if (!draftEntry) {
      return;
    }
    onSaveEntry(draftEntry);
    closeSheet();
  };

  const createReminder = () => {
    setAddReminderPickerOpen(true);
  };

  const continueCreateReminder = () => {
    setAddReminderPickerOpen(false);
    openDraft(
      {
        id: Date.now(),
        type: selectedNewReminderType,
        time: '06:54',
        note: 'Default',
        date: 'Apr 28, 2026',
        enabled: true,
        dayList: ['Mon', 'Thu', 'Fri'],
      },
      true,
    );
  };

  const visibleEntries = entries.filter((entry) => entry.type !== 'Hydrate');
  const weekdayLabels = ['Mon', 'Tus', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const;

  return (
    <div className="relative h-full bg-[#F8F8F8]">
      <div className="h-full overflow-y-auto px-[18px] pb-8 pt-5">
        <StatusBar />

      <div className="mt-[26px] flex items-center gap-4">
        <button onClick={onBack} className="grid h-8 w-8 place-items-center">
          <ArrowLeft className="h-6 w-6 stroke-[2.4] text-[#171717]" />
        </button>
        <div className="text-[20px] font-semibold leading-none tracking-[-0.02em] text-[#171717]">Reminder</div>
      </div>

        <div className="mt-12 space-y-6">
          {visibleEntries.map((entry) => (
            <div
              key={entry.id}
              onClick={() => openDraft(entry)}
              className="mx-auto block h-[124px] w-[324px] rounded-[16px] bg-white px-[18px] py-4 text-left shadow-[0_4px_12px_rgba(0,0,0,0.10)]"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="grid h-8 w-8 place-items-center overflow-hidden rounded-full bg-transparent">
                    <ReminderTypeIcon type={entry.type} className="h-8 w-8" />
                  </div>
                  <div className="text-[16px] font-medium leading-[1.25] tracking-[-0.02em] text-[#171717]">
                    {entry.type === 'Blood Pressure' && 'Record Blood Pressure'}
                    {entry.type === 'Blood Sugar' && 'Record Blood Sugar'}
                    {entry.type === 'Heart Rate' && 'Record Heart Rate'}
                    {entry.type === 'Weight & BMI' && 'Record Weight & BMI'}
                  </div>
                </div>

                <button
                  onClick={(event) => {
                    event.stopPropagation();
                    onToggleEntry(entry.id);
                  }}
                  aria-label={entry.enabled ? 'Disable reminder' : 'Enable reminder'}
                  className={`h-[30px] w-[50px] rounded-full p-[3px] transition ${
                    entry.enabled ? 'bg-[#5B86E5]' : 'bg-[#BCBEC2]'
                  }`}
                >
                  <div
                    className={`h-[24px] w-[24px] rounded-full bg-white shadow-[0_4px_12px_rgba(0,0,0,0.10)] transition ${
                      entry.enabled ? 'translate-x-[20px]' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              <div className="mt-[18px] text-[16px] font-semibold leading-none tracking-[-0.02em] text-[#171717] [font-variant-numeric:tabular-nums]">
                {entry.time}
              </div>

              <div className="mt-[16px] text-[14px] font-medium leading-none tracking-[-0.02em] text-[#BCBEC2]">
                {entry.dayList.join(',')}
              </div>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-4 w-[324px]">
          <button
            onClick={createReminder}
            className="flex h-[64px] w-full items-center justify-center gap-3 rounded-full bg-[#5B86E5] text-[24px] font-semibold text-white shadow-[0_4px_12px_rgba(0,0,0,0.10)]"
          >
            <Plus className="h-8 w-8" />
            <span>Add Reminder</span>
          </button>
        </div>
      </div>

      {addReminderPickerOpen && (
        <div className="absolute inset-0 z-[130] bg-black/50" onClick={() => setAddReminderPickerOpen(false)}>
          <div className="absolute inset-x-0 bottom-0 rounded-t-[28px] bg-white px-6 pb-7 pt-6 shadow-[0_4px_12px_rgba(0,0,0,0.10)]" onClick={(event) => event.stopPropagation()}>
            <div className="text-center text-[28px] font-semibold leading-[1.15] tracking-[-0.03em] text-[#171717]">
              Reminder me to record
            </div>

            <div className="mt-8">
              {([
                ['Blood Pressure', 'Blood Pressure'],
                ['Blood Sugar', 'Blood Sugar'],
                ['Heart Rate', 'Heart Rate'],
                ['Weight & BMI', 'Weight & BMI'],
              ] as const).map(([type, art], index) => {
                const selected = selectedNewReminderType === type;
                return (
                  <button
                    key={type}
                    onClick={() => setSelectedNewReminderType(type)}
                    className={`flex w-full items-center justify-between py-6 text-left ${index > 0 ? 'border-t border-[#ECECEC]' : ''}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="grid h-12 w-12 place-items-center overflow-hidden rounded-full">
                        <ReminderTypeIcon type={art} className="h-12 w-12" />
                      </div>
                      <div className="text-[18px] font-medium tracking-[-0.02em] text-[#171717]">{type}</div>
                    </div>
                    <div
                      className={`grid h-11 w-11 place-items-center rounded-full border-[3px] ${
                        selected ? 'border-[#5B86E5] bg-[#5B86E5] text-white' : 'border-[#8D9196] bg-white text-transparent'
                      }`}
                    >
                      <Check className="h-5 w-5 stroke-[3]" />
                    </div>
                  </button>
                );
              })}
            </div>

            <button
              onClick={continueCreateReminder}
              className="mt-6 flex h-[64px] w-full items-center justify-center rounded-full bg-[#5B86E5] text-[22px] font-semibold text-white"
            >
              Continue
            </button>
          </div>
        </div>
      )}

      {draftEntry && (
        <div className="absolute inset-0 z-[130] bg-black/50">
          <div className="absolute inset-x-0 bottom-0 rounded-t-[28px] bg-white px-6 pb-7 pt-6 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
            <div className="flex items-start justify-between gap-4">
              <div className="text-[28px] font-semibold leading-[1.15] tracking-[-0.03em] text-[#171717]">
                Reminder for {draftEntry.type}
              </div>
              {!isNewReminder && (
                <button
                  onClick={() => {
                    onDeleteEntry(draftEntry.id);
                    closeSheet();
                  }}
                  className="mt-1 text-[#FF4C4C]"
                  aria-label="Delete reminder"
                >
                  <TrashIcon />
                </button>
              )}
            </div>

            <div className="mt-8 flex items-center justify-center gap-6">
              <TimeWheel
                values={getReminderHourOptions(draftEntry.time)}
                selectedValue={draftEntry.time.split(':')[0] ?? '06'}
                onSelect={(nextHour) =>
                  setDraftEntry((current) =>
                    current ? { ...current, time: `${nextHour}:${current.time.split(':')[1] ?? '00'}` } : current,
                  )
                }
              />
              <div className="pb-6 text-[34px] font-medium text-[#171717]">:</div>
              <TimeWheel
                values={getReminderMinuteOptions(draftEntry.time)}
                selectedValue={draftEntry.time.split(':')[1] ?? '00'}
                onSelect={(nextMinute) =>
                  setDraftEntry((current) =>
                    current ? { ...current, time: `${current.time.split(':')[0] ?? '06'}:${nextMinute}` } : current,
                  )
                }
              />
            </div>

            <div className="mt-8 text-[20px] font-medium text-[#171717]">Repeat</div>

            <div className="mt-5 grid grid-cols-7 gap-3">
              {weekdayLabels.map((day) => {
                const selected = draftEntry.dayList.includes(day);
                return (
                  <div key={day} className="text-center">
                    <div className="text-[16px] font-medium uppercase tracking-[-0.02em] text-[#171717]">{day}</div>
                    <button
                      onClick={() =>
                        setDraftEntry((current) =>
                          current
                            ? {
                                ...current,
                                dayList: current.dayList.includes(day)
                                  ? current.dayList.filter((item) => item !== day)
                                  : [...current.dayList, day],
                              }
                            : current,
                        )
                      }
                      className={`mx-auto mt-4 grid h-10 w-10 place-items-center rounded-full border-[3px] ${
                        selected ? 'border-[#5B86E5] bg-[#5B86E5] text-white' : 'border-[#8D9196] bg-white text-transparent'
                      }`}
                    >
                      <Check className="h-5 w-5 stroke-[3]" />
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="mt-9 flex gap-4">
              <button onClick={closeSheet} className="flex-1 rounded-[16px] border-2 border-[#5B86E5] px-4 py-4 text-[18px] font-semibold text-[#5B86E5]">
                Cancel
              </button>
              <button onClick={persistDraft} className="flex-1 rounded-[16px] bg-[#5B86E5] px-4 py-4 text-[18px] font-semibold text-white">
                {isNewReminder ? 'Add' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StepCountScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="h-full overflow-y-auto bg-[#FAFAF8] px-[18px] pb-10 pt-5">
      <StatusBar />

      <div className="mt-[30px] flex items-center gap-4">
        <button onClick={onBack} className="grid h-10 w-10 place-items-center">
          <ArrowLeft className="h-8 w-8 stroke-[2.4] text-[#171717]" />
        </button>
        <div className="text-[20px] font-semibold leading-none tracking-[-0.02em] text-[#171717]">Steps</div>
      </div>

      <div className="mt-8 flex justify-center">
        <div className="relative grid h-[248px] w-[248px] place-items-center rounded-full border-[18px] border-[#F6F5F1] bg-[#FBFBF9]">
          <div className="text-center">
            <div className="flex justify-center">
              <div className="grid h-8 w-8 place-items-center rounded-full text-[#67D096]">
                <Footprints className="h-6 w-6" />
              </div>
            </div>
            <div className="mt-2 text-[20px] font-semibold leading-none tracking-[-0.02em] text-[#171717]">0</div>
            <div className="mt-3 flex items-center justify-center gap-1.5 text-[18px] font-semibold tracking-[-0.02em] text-[#A8A8A8]">
              <span>/10000</span>
              <Footprints className="h-5 w-5 text-[#4BC27F]" />
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-[300px] text-center text-[16px] font-medium leading-[1.28] tracking-[-0.02em] text-[#B7B7B7]">
        It is generally recommended to take at least7,000 to 10,000 outdoor steps each day toboost overall well-being and HRV health.
      </div>

      <div className="mt-6 rounded-[16px] bg-white px-4 pb-4 pt-4 shadow-[0_4px_12px_rgba(0,0,0,0.08)]">
        <div className="text-[17px] font-semibold leading-none tracking-[-0.02em] text-[#171717]">Recent Trends</div>

        <div className="mt-4 flex items-center justify-between">
          <div className="text-[13px] font-semibold tracking-[-0.02em] text-[#B7B7B7]">
            <span className="text-[#5B86E5]">0</span>/Ayg.d
          </div>
          <div className="flex items-center gap-4 text-[12px] font-semibold tracking-[-0.02em] text-[#C2C2C2]">
            <div className="flex items-center gap-1.5">
              <div className="h-[2px] w-5 rounded-full bg-[#5B86E5]" />
              <span>Ayg.</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="h-0 w-5 border-t-[2px] border-dashed border-[#5B86E5]" />
              <span>Goal</span>
            </div>
          </div>
        </div>

        <div className="mt-4 flex h-[120px] items-center justify-center rounded-[14px] bg-[#FFFEFB]">
          <div className="text-center">
            <div className="text-[13px] font-medium text-[#F0BE3C]">No chart data available.</div>
            <div className="mx-auto mt-2 h-8 w-8 rounded-full border-[3px] border-[#9BC1FF] border-t-transparent" />
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2 px-2 py-1.5">
            <div className="grid h-5 w-5 place-items-center rounded-full bg-[#5B86E5] text-white">
              <Check className="h-3 w-3 stroke-[3]" />
            </div>
            <div className="text-[12px] font-medium tracking-[-0.02em] text-[#B7B7B7]">Met Goal: 0 d</div>
          </div>
          <div className="flex items-center gap-2 px-2 py-1.5">
            <div className="grid h-5 w-5 place-items-center rounded-full border-[3px] border-[#5B86E5] border-t-transparent" />
            <div className="text-[12px] font-medium tracking-[-0.02em] text-[#B7B7B7]">Missed Goal: 0 d</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TimeWheel({
  values,
  selectedValue,
  onSelect,
}: {
  values: string[];
  selectedValue: string;
  onSelect: (value: string) => void;
}) {
  return (
    <div className="w-[140px] rounded-[16px] bg-[#ECF2F0] px-5 py-4">
      {values.map((value, index) => {
        const selected = value === selectedValue;
        return (
          <button
            key={`${value}-${index}`}
            onClick={() => onSelect(value)}
            className={`flex h-[52px] w-full items-center justify-center border-[#D4DBD7] text-center ${
              index === 1 ? 'border-y text-[#171717]' : 'text-[#8D9196]'
            } ${selected ? 'text-[28px] font-semibold' : 'text-[22px] font-medium'}`}
          >
            {value}
          </button>
        );
      })}
    </div>
  );
}

function TrashIcon() {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M10.5 7.5H19.5" stroke="#FF4C4C" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M12.25 7.5C12.25 6.25736 13.2574 5.25 14.5 5.25H15.5C16.7426 5.25 17.75 6.25736 17.75 7.5" stroke="#FF4C4C" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M8.75 10.25V22C8.75 23.5188 9.98122 24.75 11.5 24.75H18.5C20.0188 24.75 21.25 23.5188 21.25 22V10.25" stroke="#FF4C4C" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M12.75 13V21" stroke="#FF4C4C" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M17.25 13V21" stroke="#FF4C4C" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

function WeightOverviewMiniChart({
  values,
  accent,
}: {
  values: number[];
  accent: string;
}) {
  const safeValues = values.length > 0 ? values : [3, 3, 9.7];
  const maxValue = Math.max(...safeValues, 12);

  return (
    <div className="mt-5 rounded-[18px] bg-[linear-gradient(180deg,#FBFDFF_0%,#F3F7FB_100%)] px-4 pb-4 pt-3">
      <div className="flex items-center justify-between text-[11px] text-[#A9B4C4]">
        <span>12</span>
        <span>{maxValue.toFixed(1)}</span>
      </div>
      <div className="mt-3 grid grid-cols-[22px_1fr] gap-3">
        <div className="space-y-[11px] pt-1 text-[11px] text-[#A9B4C4]">
          {[4, 3, 2, 1, 0].map((label) => (
            <div key={label} className="h-4 text-right leading-4">{label}</div>
          ))}
        </div>
        <div>
          <div className="space-y-[11px]">
            {[4, 3, 2, 1, 0].map((line) => (
              <div key={line} className="border-t border-dashed border-[#DEE8F2]" />
            ))}
          </div>
          <div className="mt-[-112px] flex justify-around px-5">
            {safeValues.map((value, index) => {
              const height = Math.max(56, Math.round((value / maxValue) * 112));
              return (
                <div key={`${value}-${index}`} className="flex flex-col items-center">
                  <div className="mb-2 text-[11px] font-medium text-[#9AA8BC]">{value.toFixed(1)}</div>
                  <div className="relative flex items-end" style={{ height: 112 }}>
                    <div
                      className="w-[16px] rounded-t-[10px] opacity-26"
                      style={{ height, backgroundColor: accent }}
                    />
                    <div
                      className="absolute left-1/2 h-[14px] w-[14px] -translate-x-1/2 rounded-full border-2 border-white shadow-[0_4px_10px_rgba(91,134,229,0.18)]"
                      style={{ bottom: height - 7, backgroundColor: accent }}
                    />
                  </div>
                  <div className="mt-9 text-[11px] text-[#A9B4C4]">12.20</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function WeightOverviewMetricCard({
  title,
  unit,
  max,
  min,
  average,
  chartValues,
  accent,
}: {
  title: string;
  unit: string;
  max: number;
  min: number;
  average: number;
  chartValues: number[];
  accent: string;
}) {
  return (
    <div className="soft-card rounded-[22px] px-4 pb-4 pt-4">
      <div className="flex items-center justify-between">
        <div className="text-[17px] font-semibold text-[#171717]">{title}</div>
        <div className="rounded-full bg-[#EEF4FF] px-3 py-1 text-[12px] font-semibold text-[#5B86E5]">Unit:{unit}</div>
      </div>
      <div className="mt-5 grid grid-cols-3 text-center">
        <div>
          <div className="text-[13px] text-[#B8B8B8]">Max</div>
          <div className="mt-2 text-[20px] font-semibold text-[#171717]">{max || 0}</div>
        </div>
        <div>
          <div className="text-[13px] text-[#B8B8B8]">Min</div>
          <div className="mt-2 text-[20px] font-semibold text-[#171717]">{min || 0}</div>
        </div>
        <div>
          <div className="text-[13px] text-[#B8B8B8]">Average</div>
          <div className="mt-2 text-[20px] font-semibold text-[#171717]">{average || 0}</div>
        </div>
      </div>
      <div className="mt-5 pt-4">
        <WeightOverviewMiniChart values={chartValues} accent={accent} />
      </div>
    </div>
  );
}

function WeightTrackerScreenV2({
  latestRecord,
  records,
  onBack,
  onAddRecord,
  onOpenLatest,
  onOpenHistory,
  onOpenReminder,
  onOpenRecord,
  showEmptyGuide = true,
}: {
  latestRecord: WeightRecord | null;
  records: WeightRecord[];
  onBack: () => void;
  onAddRecord: () => void;
  onOpenLatest: () => void;
  onOpenHistory: () => void;
  onOpenReminder: () => void;
  onOpenRecord: (id: number) => void;
  showEmptyGuide?: boolean;
}) {
  const shouldShowEmptyGuide = records.length === 0 && showEmptyGuide;
  const visibleRecords = records.slice(0, 2);
  const averageWeight = records.length
    ? Math.round(records.reduce((sum, item) => sum + item.weight, 0) / records.length)
    : 77;
  const averageBmi = records.length
    ? Math.round(records.reduce((sum, item) => sum + item.bmi, 0) / records.length)
    : 77;
  const weightValues = records.length > 0 ? records.slice(0, 3).reverse().map((item) => item.weight) : [3, 3, 9.7];
  const bmiValues = records.length > 0 ? records.slice(0, 3).reverse().map((item) => Number(item.bmi.toFixed(1))) : [3, 3, 9.7];
  const statsLegend = [
    ['Very severely underweight', '#3B82F6'],
    ['Severely underweight', '#11C52D'],
    ['Underweight', '#F4C542'],
    ['Normal', '#FF7A45'],
    ['Overweight', '#FF5C42'],
    ['Obese Class I', '#FF3B30'],
    ['Obese Class II', '#E53935'],
    ['Obese Class III', '#D32F2F'],
  ] as const;

  return (
    <div className="relative h-full overflow-hidden bg-[linear-gradient(180deg,#F6FBF8_0%,#EEF5F1_100%)]">
      <div className="h-full overflow-y-auto pb-[104px]">
        <div className="bg-[linear-gradient(180deg,#6D97F0_0%,#5B86E5_34%,#4A73CF_100%)] px-[16px] pb-6 pt-5 text-white">
          <StatusBar light />
          <div className="mt-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button onClick={onBack} className="grid h-8 w-8 place-items-center">
                <ArrowLeft className="h-6 w-6 stroke-[2.4]" />
              </button>
              <div className="text-[18px] font-semibold">Weight &amp; BMI</div>
            </div>
            <button onClick={onOpenReminder} className="grid h-8 w-8 place-items-center">
              <AlarmClock className="h-5 w-5 stroke-[2.2]" />
            </button>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <div className="text-[16px] font-semibold">Detail</div>
            <button className="flex h-[36px] items-center gap-2 rounded-full bg-white/24 px-4 text-[12px] font-medium text-white backdrop-blur-[2px]">
              <span>Dec 11,2024-Dec 11,2024</span>
              <Filter className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="rounded-t-[28px] bg-[linear-gradient(180deg,#F8FCFA_0%,#F0F6F2_100%)] px-[16px] pb-4 pt-5">
          <div className="space-y-4">
          <WeightOverviewMetricCard
            title="Weight"
            unit="kg"
            max={records.length ? Math.round(Math.max(...records.map((item) => item.weight))) : 100}
            min={records.length ? Math.round(Math.min(...records.map((item) => item.weight))) : 70}
            average={averageWeight}
            chartValues={weightValues}
            accent="#12D438"
          />
          <WeightOverviewMetricCard
            title="BMI"
            unit="kg"
            max={records.length ? Math.round(Math.max(...records.map((item) => item.bmi))) : 100}
            min={records.length ? Math.round(Math.min(...records.map((item) => item.bmi))) : 70}
            average={averageBmi}
            chartValues={bmiValues}
            accent="#FF7A45"
          />

          <div className="soft-card p-4"> 
            <div className="space-y-4"> 
              {visibleRecords.length > 0 ? visibleRecords.map((record) => (
                <button key={record.id} onClick={() => onOpenRecord(record.id)} className="flex w-full items-start gap-4 text-left"> 
                  <div className="w-[54px] shrink-0 pt-2 text-[#171717]"> 
                    <div className="text-[22px] font-semibold leading-none">{Math.round(record.weight)}</div>
                    <div className="mt-2 text-[12px] text-[#B7B7B7]">KG</div>
                  </div>
                  <div className="flex-1 border-l-[4px] border-[#12D438] pl-4"> 
                    <div className="flex items-start justify-between gap-3"> 
                      <div>
                        <div className="text-[18px] font-semibold text-[#171717]">{record.status || 'Normal'}</div>
                        <div className="mt-2 text-[14px] text-[#171717]">Height: {record.height.toFixed(1)} cm</div>
                      </div>
                      <ChevronRight className="mt-1 h-5 w-5 shrink-0 text-[#B7B7B7]" />
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2"> 
                      <span className="rounded-[8px] bg-[#F1F7F3] px-3 py-2 text-[12px] text-[#171717]">BMI:{record.bmi.toFixed(0)}</span>
                      <span className="rounded-[8px] bg-[#F1F7F3] px-3 py-2 text-[12px] text-[#171717]">{record.note || 'After Meal'}</span>
                    </div>
                    <div className="mt-3 text-[12px] text-[#B7B7B7]">{record.time}</div>
                  </div>
                </button>
              )) : (
                <div className="rounded-[8px] bg-[#F7F7F7] px-4 py-6 text-center text-[13px] text-[#9A9683]">Save your first weight record to start tracking BMI.</div>
              )}
            </div>
            <button onClick={onOpenHistory} className="mt-5 flex h-[44px] w-full items-center justify-center rounded-full bg-[#EEF4FF] text-[16px] font-semibold text-[#171717]">All History</button>
          </div>

          <div className="soft-card p-4"> 
            <div className="text-[16px] font-semibold text-[#171717]">Statistics</div>
            <div className="mt-5 flex items-center gap-4"> 
              <div className="relative grid h-[116px] w-[116px] shrink-0 place-items-center rounded-full bg-[conic-gradient(#3B82F6_0deg_140deg,#11C52D_140deg_250deg,#FF7A45_250deg_360deg)]"> 
                <div className="grid h-[88px] w-[88px] place-items-center rounded-full bg-white text-center"> 
                  <div className="text-[18px] font-semibold text-[#171717]">{records.length || 3}</div>
                  <div className="text-[12px] text-[#B7B7B7]">In total</div>
                </div>
              </div>
              <div className="space-y-2 text-[12px] text-[#171717]"> 
                {statsLegend.map(([label, color]) => (
                  <div key={label} className="flex items-center gap-2"> 
                    <span className="h-3 w-3 rounded-full" style={{ backgroundColor: color }} />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="soft-card p-4"> 
            <div className="text-[16px] font-semibold text-[#171717]">Recommended Reading</div>
            <div className="mt-4 space-y-4"> 
              <button onClick={onOpenLatest} className="flex w-full items-center gap-3 text-left"> 
                <div className="flex-1 text-[14px] leading-[1.5] text-[#171717]">Understanding Glucose Metabolism</div>
                <img src="/reading/family-meal.png" alt="Reading" className="h-[64px] w-[92px] rounded-[8px] object-cover" />
              </button>
              <button onClick={onOpenLatest} className="flex w-full items-center gap-3 text-left"> 
                <div className="flex-1 text-[14px] leading-[1.5] text-[#171717]">Type 1 vs Type 2 Diabetes</div>
                <img src="/reading/checkup.png" alt="Reading" className="h-[64px] w-[92px] rounded-[8px] object-cover" />
              </button>
            </div>
          </div>

          <div className="soft-card p-4">
            <div className="text-[16px] font-semibold text-[#171717]">Reminder</div>
            <div className="mt-4 flex items-center justify-between gap-4">
              <div className="flex-1">
                <div className="text-[14px] leading-[1.7] text-[#171717]">Schedule smart alarms for health</div>
                <button onClick={onOpenReminder} className="mt-4 flex h-[48px] items-center gap-2 rounded-full bg-[#5B86E5] px-6 text-[14px] font-semibold text-white">
                  <span>Add Reminder</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
              <div className="grid h-[88px] w-[88px] shrink-0 place-items-center rounded-full bg-[#E6F3EB]">
                <AlarmClock className="h-10 w-10 text-[#F06A8A]" />
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>

      <div className="absolute inset-x-[18px] bottom-5 z-50">
        <button
          onClick={onAddRecord}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#5B86E5] text-[18px] font-semibold text-white shadow-[0_4px_12px_rgba(0,0,0,0.10)]"
        >
          <Plus className="h-5 w-5" />
          <span>Add Record</span>
        </button>
      </div>

      {showEmptyGuide && (
        <EmptyAddRecordGuide
          message="Add your first Weight & BMI data"
          iconSrc="/home-icons/bmi.png"
          bubbleInsetClass="inset-x-[16px]"
        />
      )}
    </div>
  );
}

function WeightHistoryScreenV2({
  records,
  onBack,
  onOpenRecord,
}: {
  records: WeightRecord[];
  onBack: () => void;
  onOpenRecord: (id: number) => void;
}) {
  return (
    <div className="h-full overflow-y-auto bg-white px-[18px] pt-5">
      <StatusBar />
      <MeasureTopBar title="History" onBack={onBack} />
      <div className="mt-4 flex items-center justify-between">
        <button className="flex h-9 items-center gap-2 rounded-full bg-[#F8F8F8] px-4 text-[12px] text-[#171717]">
          <span>Dec 11,2024-Dec 13,2024</span>
        </button>
        <button className="rounded-full bg-[#5B86E5] px-4 py-2 text-[11px] font-semibold text-white">Export</button>
      </div>

      <NativeAdPlaceholder className="mt-4" />

      <div className="mt-4 space-y-3">
        {records.map((record) => (
          <button key={record.id} onClick={() => onOpenRecord(record.id)} className="w-full rounded-[16px] bg-white p-4 text-left shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="health-value text-[#171717]">{record.weight.toFixed(0)}</div>
                <div className="mt-1 text-[12px] text-[#8B876E]">KG</div>
              </div>
              <div className="flex-1 border-l-2 border-[#5B86E5] pl-3">
                <div className="text-[16px] font-semibold text-[#171717]">{record.status}</div>
                <div className="mt-1 text-[12px] text-[#5D594A]">Height:{record.height}cm</div>
                <div className="mt-2 flex flex-wrap gap-2">
                  <span className="rounded-[10px] bg-[#F6F5EE] px-2.5 py-1 text-[11px] text-[#8B876E]">BMI:{record.bmi.toFixed(1)}</span>
                  <span className="rounded-[10px] bg-[#F6F5EE] px-2.5 py-1 text-[11px] text-[#8B876E]">{record.note ?? 'Default'}</span>
                </div>
                <div className="mt-2 text-[11px] text-[#A39A94]">{record.time}</div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function WeightRecordScreenV2({
  weight,
  height,
  note,
  dateValue,
  noteSheetOpen,
  onChangeWeight,
  onChangeHeight,
  onChangeDate,
  onOpenNoteSheet,
  onCloseNoteSheet,
  onSelectNote,
  onBack,
  onSave,
}: {
  weight: string;
  height: string;
  note: string;
  dateValue: string;
  noteSheetOpen: boolean;
  onChangeWeight: (value: string) => void;
  onChangeHeight: (value: string) => void;
  onChangeDate: (value: string) => void;
  onOpenNoteSheet: () => void;
  onCloseNoteSheet: () => void;
  onSelectNote: (note: string) => void;
  onBack: () => void;
  onSave: () => void;
}) {
  const numericWeight = Number(weight) || 0;
  const numericHeight = Number(height) || 0;
  const bmi = numericHeight > 0 ? numericWeight / ((numericHeight / 100) * (numericHeight / 100)) : 0;
  const noteOptions = ['Default', 'After breakfast', 'Before breakfast', 'After lunch', 'Before lunch', 'After dinner', 'Morning', 'At noon', 'Evening', 'At night'];
  const dateOptions = buildWeightDateOptions(dateValue);

  return (
    <div className="relative h-full overflow-hidden bg-white">
      <div className="h-full overflow-y-auto px-[18px] pb-8 pt-5">
        <StatusBar />
        <div className="mt-[30px] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="grid h-7 w-7 place-items-center">
              <ArrowLeft className="h-5 w-5 stroke-[2.3] text-[#171717]" />
            </button>
            <div className="text-[16px] font-semibold text-[#171717]">New record</div>
          </div>
          <button onClick={onSave} className="grid h-7 w-7 place-items-center rounded-full bg-[#5B86E5] text-white">
            <Check className="h-4.5 w-4.5 stroke-[3]" />
          </button>
        </div>

        <NativeAdPlaceholder className="mt-5" />

        <div className="mt-5 grid grid-cols-2 gap-3">
          <label className="rounded-[14px] bg-[#F4F8FD] px-3 py-3">
            <div className="text-center text-[11px] text-[#8B876E]">Weight</div>
            <input
              value={weight}
              inputMode="decimal"
              onChange={(event) => onChangeWeight(event.target.value.replace(/[^\d.]/g, '').slice(0, 5))}
              className="health-value mt-2 w-full bg-transparent text-center text-[#5B86E5] outline-none"
            />
            <div className="mt-1 text-center text-[10px] text-[#B4AF98]">KG</div>
          </label>
          <label className="rounded-[14px] bg-[#F4F8FD] px-3 py-3">
            <div className="text-center text-[11px] text-[#8B876E]">Height</div>
            <input
              value={height}
              inputMode="numeric"
              onChange={(event) => onChangeHeight(event.target.value.replace(/[^\d]/g, '').slice(0, 3))}
              className="health-value mt-2 w-full bg-transparent text-center text-[#5B86E5] outline-none"
            />
            <div className="mt-1 text-center text-[10px] text-[#B4AF98]">CM</div>
          </label>
        </div>

        <div className="mt-5 rounded-[16px] bg-[#F7FBF8] p-4">
          <div className="text-[15px] font-semibold text-[#5B86E5]">Overweight</div>
          <div className="mt-1 text-[11px] text-[#8B876E]">BMI is {bmi > 0 ? bmi.toFixed(1) : '--'}</div>
          <div className="mt-3">
            <WeightGauge bmi={bmi} />
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 text-[12px] text-[#5B86E5]">
          <Clock3 className="h-4 w-4" />
          <span>Gender Male | Age:45</span>
        </div>

        <div className="mt-5">
          <div className="flex items-center justify-between">
            <div className="text-[16px] font-semibold text-[#171717]">Date</div>
            <button onClick={onOpenNoteSheet} className="rounded-full bg-[#5B86E5] px-5 py-2 text-[12px] font-semibold text-white">
              Notes +
            </button>
          </div>
          <div className="mt-3 rounded-[16px] bg-white p-3 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
            <div className="space-y-3">
              {dateOptions.map((option, index) => {
                const active = index === 1;
                return (
                  <button
                    key={option.value}
                    onClick={() => onChangeDate(option.value)}
                    className={`grid w-full grid-cols-[1.1fr_1fr_0.75fr_0.9fr_0.35fr_0.7fr] items-center rounded-full px-5 py-4 text-center ${
                      active ? 'bg-[#EEF4FF] text-[#171717]' : 'text-[#BDBDBD]'
                    }`}
                  >
                    <span className={`text-[14px] ${active ? 'font-semibold' : 'font-medium'}`}>{option.year}</span>
                    <span className={`text-[14px] ${active ? 'font-semibold' : 'font-medium'}`}>{option.month}</span>
                    <span className={`text-[14px] ${active ? 'font-semibold' : 'font-medium'}`}>{option.day}</span>
                    <span className={`text-[14px] ${active ? 'font-semibold' : 'font-medium'}`}>{option.hour}</span>
                    <span className={`text-[16px] ${active ? 'font-semibold' : 'font-medium'}`}>:</span>
                    <span className={`text-[14px] ${active ? 'font-semibold' : 'font-medium'}`}>{option.minute}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {noteSheetOpen && (
        <div className="absolute inset-0 z-[130] flex items-end bg-black/45">
          <div className="w-full rounded-t-[28px] bg-white px-5 pb-6 pt-5">
            <div className="text-center text-[16px] font-semibold text-[#171717]">Note</div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {noteOptions.map((item) => (
                <button
                  key={item}
                  onClick={() => onSelectNote(item)}
                  className={`rounded-[12px] px-3 py-2 text-[11px] ${
                    note === item ? 'bg-[#F4F8FD] text-[#171717] ring-1 ring-[#5B86E5]' : 'bg-[#F7F7F7] text-[#5D594A]'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
            <button onClick={onCloseNoteSheet} className="mt-5 flex h-11 w-full items-center justify-center rounded-full bg-[#5B86E5] text-[15px] font-semibold text-white">
              Save
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function WeightReportScreenV2({
  record,
  onBack,
  onDone,
  onOpenHistory,
  actionLabel = 'Done',
}: {
  record: WeightRecord;
  onBack: () => void;
  onDone: () => void;
  onOpenHistory: () => void;
  actionLabel?: string;
}) {
  return (
    <div className="h-full overflow-y-auto bg-[#F8F7F0]">
      <div className="bg-[#5B86E5] px-[18px] pb-6 pt-5 text-white">
        <StatusBar light />
        <div className="mt-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={onBack}>
              <ArrowLeft className="h-6 w-6" />
            </button>
            <div className="text-[18px] font-semibold">Result</div>
          </div>
          <button onClick={onDone} className="text-[14px] font-semibold">{actionLabel}</button>
        </div>

        <div className="mt-4 rounded-[16px] bg-white/15 p-4">
          <div className="grid grid-cols-3 gap-3 text-center">
            <WeightValuePill label="Weight" value={record.weight.toFixed(0)} unit="KG" />
            <WeightValuePill label="Height" value={String(record.height)} unit="CM" />
            <WeightValuePill label="BMI" value={record.bmi.toFixed(1)} unit="" />
          </div>
          <div className="mt-4 text-[11px] text-white/80">{record.time}</div>
          <div className="mt-2 inline-flex rounded-full bg-white px-3 py-1 text-[11px] font-medium text-[#5B86E5]">
            {record.note ?? 'After lunch'}
          </div>
        </div>
      </div>

      <div className="space-y-4 px-[18px] py-4">
        <div className="rounded-[16px] bg-white p-4">
          <div className="text-center text-[14px] font-semibold text-[#171717]">{record.status}</div>
          <div className="mt-2 text-center text-[11px] text-[#8B876E]">BMI is {record.bmi.toFixed(1)}</div>
          <div className="mt-3">
            <WeightGauge bmi={record.bmi} />
          </div>
        </div>

        <ExclusiveAdviceCard advice={exclusiveAdviceSets.weight} />

        <ResultCard title="Recommended Reading">
          <ReadingRow title="Medications for Hypertension" />
          <ReadingRow title="Types of Hypertension" className="mt-3" />
        </ResultCard>

        <div className="rounded-[16px] bg-white p-4">
          <div className="flex items-center justify-between">
            <div className="text-[16px] font-semibold text-[#171717]">Trends</div>
            <button onClick={onOpenHistory} className="text-[11px] font-medium text-[#8B876E]">History</button>
          </div>
          <div className="mt-4 grid grid-cols-4 rounded-[14px] bg-[#FBFAF3] px-3 py-4 text-center">
            <TrendMiniBar label="2022" value={18} />
            <TrendMiniBar label="2023" value={22} />
            <TrendMiniBar label="2024" value={48} active />
            <TrendMiniBar label="Now" value={56} />
          </div>
        </div>
      </div>
    </div>
  );
}

function WeightReportScreenV3({
  record,
  onBack,
  onDone,
  onOpenHistory,
  onAddRecord,
  onOpenReminder,
  onOpenArticle,
  actionLabel = 'Done',
}: {
  record: WeightRecord;
  onBack: () => void;
  onDone: () => void;
  onOpenHistory: () => void;
  onAddRecord: () => void;
  onOpenReminder: () => void;
  onOpenArticle: (article: InfoArticle) => void;
  actionLabel?: string;
}) {
  const bmiValue = Number(record.bmi.toFixed(1));
  const bmiMin = 16;
  const bmiMax = 40;
  const bmiLeft = `${Math.max(0, Math.min(100, ((bmiValue - bmiMin) / (bmiMax - bmiMin)) * 100))}%`;
  const trendValues = [3, 3, 9.7];
  const trendHeights = trendValues.map((value) => Math.max(48, Math.min(128, (value / 9.7) * 128)));

  return (
    <div className="relative h-full overflow-hidden bg-[#F5F5F5]">
      <div className="h-full overflow-y-auto pb-8">
        <div className="bg-[#5B86E5] px-[18px] pb-[34px] pt-5 text-white">
          <StatusBar light />
          <div className="mt-[26px] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button onClick={onBack} className="grid h-8 w-8 place-items-center">
                <ArrowLeft className="h-7 w-7" />
              </button>
              <div className="text-[20px] font-semibold tracking-[-0.02em]">Result</div>
            </div>
            <button onClick={onDone} className="text-[18px] font-semibold text-white">
              {actionLabel}
            </button>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-6 text-white">
            <div>
              <div className="text-[16px] font-medium text-white/95">Weight</div>
              <div className="health-value mt-3">{record.weight.toFixed(0)}</div>
            </div>
            <div>
              <div className="text-[16px] font-medium text-white/95">Height</div>
              <div className="health-value mt-3">{record.height.toFixed(0)}</div>
            </div>
            <div>
              <div className="text-[16px] font-medium text-white/95">BMI</div>
              <div className="health-value mt-3">{record.bmi.toFixed(0)}</div>
            </div>
          </div>

          <div className="mt-12 flex items-center justify-between gap-3">
            <div className="inline-flex h-[46px] items-center rounded-full bg-white/22 px-6 text-[14px] font-medium text-white backdrop-blur-sm">
              {record.note ?? 'After lunch'}
            </div>
            <div className="text-[14px] font-medium text-white">{record.time}</div>
          </div>
        </div>

        <div className="-mt-[8px] rounded-t-[36px] bg-[#F5F5F5] px-[18px] pt-5">
          <div className="rounded-[16px] bg-white p-5 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
            <div className="text-center text-[18px] font-semibold text-[#5B86E5]">{record.status}</div>
            <div className="mt-5 text-center text-[16px] font-medium text-[#B8B8B8]">BMI 18.5~24.9</div>
            <div className="mt-8 px-1">
              <div className="relative h-14">
                <div className="absolute left-0 right-0 top-[18px] h-[26px] rounded-full bg-[linear-gradient(90deg,#3B74F2_0%,#48C4FF_18%,#63FF3A_40%,#F4F326_58%,#FF8D3A_78%,#FF3737_100%)]" />
                <div className="absolute top-[8px] h-12 w-[6px] -translate-x-1/2 rounded-full border border-white bg-[#B6EE2F]" style={{ left: bmiLeft }} />
              </div>
              <div className="mt-4 grid grid-cols-7 text-center text-[12px] font-medium text-[#B8B8B8]">
                {['16.0', '17.0', '18.5', '25.0', '30.0', '35.0', '40.0'].map((label) => (
                  <span key={label}>{label}</span>
                ))}
              </div>
            </div>
          </div>

          <ExclusiveAdviceCard advice={exclusiveAdviceSets.weight} />

          <div className="mt-4 rounded-[16px] bg-white p-5 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
            <div className="text-[19px] font-semibold text-[#171717]">Recommended Reading</div>
            <div className="mt-6 space-y-6">
              <button onClick={() => onOpenArticle(infoArticleLookup['bp-medications']!)} className="flex w-full items-center gap-4 text-left">
                <div className="flex-1 text-[15px] leading-[1.45] text-[#171717]">Medications for Hypertension</div>
                <div className="h-[74px] w-[108px] rounded-[12px] bg-[linear-gradient(135deg,#F0D2C8_0%,#D49E84_100%)]" />
              </button>
              <button onClick={() => onOpenArticle(infoArticleLookup['bp-types']!)} className="flex w-full items-center gap-4 text-left">
                <div className="flex-1 text-[15px] leading-[1.45] text-[#171717]">Types of Hypertension</div>
                <div className="h-[74px] w-[108px] rounded-[12px] bg-[linear-gradient(135deg,#F8E7DF_0%,#E7B8A2_100%)]" />
              </button>
            </div>
          </div>

          <div className="mt-4 rounded-[16px] bg-white p-5 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
            <div className="flex items-center justify-between">
              <div className="text-[19px] font-semibold text-[#171717]">Trends</div>
              <button onClick={onOpenHistory} className="flex items-center gap-1 text-[14px] font-medium text-[#C2C2C2]">
                <span>History</span>
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-5 rounded-[16px] bg-[#FBFBFB] px-4 pb-5 pt-4">
              <div className="grid grid-cols-[26px_1fr] gap-x-3">
                <div className="space-y-[24px] pt-1 text-[12px] text-[#B5B5B5]">
                  <div>12</div>
                  <div>4</div>
                  <div>3</div>
                  <div>2</div>
                  <div>1</div>
                  <div>0</div>
                </div>
                <div>
                  <div className="relative h-[220px]">
                    {[0, 1, 2, 3, 4, 5].map((index) => (
                      <div key={index} className="absolute left-0 right-0 border-t border-dashed border-[#E6E6E6]" style={{ top: `${index * 44}px` }} />
                    ))}
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-center gap-10 px-6">
                      {trendHeights.map((height, index) => {
                        const active = index === trendHeights.length - 1;
                        return (
                          <div key={`weight-trend-${index}`} className="flex flex-col items-center">
                            <div className="mb-2 text-[12px] text-[#BDBDBD]">{trendValues[index].toFixed(1)}</div>
                            <div
                              className={`relative w-[30px] rounded-t-full ${active ? 'bg-[rgba(255,122,69,0.28)]' : 'bg-[rgba(72,211,87,0.28)]'}`}
                              style={{ height: `${height}px` }}
                            >
                              <div className={`absolute left-1/2 top-1 h-5 w-5 -translate-x-1/2 rounded-full ${active ? 'bg-[#FF7A45]' : 'bg-[#1ED638]'}`} />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-center gap-10 px-6 text-[12px] text-[#BDBDBD]">
                    {trendHeights.map((_, index) => (
                      <span key={`weight-trend-date-${index}`}>12.20</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 pb-6">
            <button onClick={onAddRecord} className="flex h-[54px] w-full items-center justify-center gap-2 rounded-[16px] bg-[#5B86E5] text-[18px] font-semibold text-white shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
              <Plus className="h-5 w-5" />
              <span>Add Record</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function WeightHistoryListCard({
  leadingValue,
  leadingUnit,
  title,
  subtitle,
  tags,
  time,
  accent,
}: {
  leadingValue: string;
  leadingUnit: string;
  title: string;
  subtitle: string;
  tags: string[];
  time: string;
  accent: string;
}) {
  return (
    <div className="w-full rounded-[16px] bg-[#FBFAF3] p-3 text-left">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-[56px]">
          <div className="health-value text-[#171717]">{leadingValue}</div>
          <div className="mt-1 text-[12px] text-[#8B876E]">{leadingUnit}</div>
        </div>
        <div className="flex-1 border-l-2 pl-3" style={{ borderColor: accent }}>
          <div className="text-[16px] font-semibold text-[#171717]">{title}</div>
          <div className="mt-1 text-[12px] text-[#5D594A]">{subtitle}</div>
          <div className="mt-2 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span key={tag} className="rounded-[10px] bg-white px-2.5 py-1 text-[11px] text-[#8B876E]">
                {tag}
              </span>
            ))}
          </div>
          <div className="mt-2 text-[11px] text-[#A39A94]">{time}</div>
        </div>
      </div>
    </div>
  );
}

function WeightMiniStatCard({
  title,
  max,
  min,
  average,
  unit,
}: {
  title: string;
  max: number;
  min: number;
  average: number;
  unit: string;
}) {
  return (
    <div className="rounded-[16px] bg-white p-4 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
      <div className="text-[15px] font-semibold text-[#171717]">{title}</div>
      <div className="mt-4 grid grid-cols-3 gap-2 text-center">
        <div>
          <div className="text-[10px] text-[#A39A94]">Max</div>
          <div className="mt-1 text-[18px] font-semibold text-[#171717]">{max || 0}</div>
        </div>
        <div>
          <div className="text-[10px] text-[#A39A94]">Min</div>
          <div className="mt-1 text-[18px] font-semibold text-[#171717]">{min || 0}</div>
        </div>
        <div>
          <div className="text-[10px] text-[#A39A94]">Average</div>
          <div className="mt-1 text-[18px] font-semibold text-[#171717]">{average || 0}</div>
        </div>
      </div>
      {unit && <div className="mt-3 text-[10px] text-[#B4AF98]">Unit:{unit}</div>}
    </div>
  );
}

function WeightValuePill({ label, value, unit }: { label: string; value: string; unit: string }) {
  return (
    <div>
      <div className="text-[11px] text-white/80">{label}</div>
      <div className="health-value mt-2">{value}</div>
      {unit ? <div className="mt-1 text-[10px] text-white/80">{unit}</div> : <div className="mt-1 h-[14px]" />}
    </div>
  );
}

function MeasureGuideScreen({ onNext }: { onNext: () => void }) {
  return (
    <div className="h-full bg-white px-[18px] pt-5">
      <StatusBar />
      <div className="mt-5 flex items-center">
        <div className="text-[22px] font-semibold text-[#171717]">Measure</div>
      </div>

      <div className="mt-4 flex flex-col items-center">
        <h2 className="text-[22px] font-semibold text-[#171717]">Measure Tips</h2>
        <div className="mt-5 flex h-[186px] w-[324px] items-center justify-center">
          <PhoneGuideIllustration />
        </div>
        <p className="mt-4 w-[324px] text-center text-[16px] font-medium leading-[1.45] text-[#5B86E5]">
          When the finder turns red, you&apos;re doing it right
        </p>

        <TipsList
          className="mt-5"
          markerClass="bg-[#5B86E5]"
          items={[
            'Put your finger over the phone camera but not on the flashlight which is hot.',
            "Stay calm and don't move until the measurement is done!",
            "Please make sure you are in good lighting or it's better to keep the flashlight on!",
          ]}
        />

        <button
          onClick={onNext}
          className="mt-7 h-[54px] w-[324px] rounded-[16px] bg-[#5B86E5] text-[18px] font-semibold text-white"
        >
          Next
        </button>
      </div>
    </div>
  );
}

function MeasurePermissionScreen({
  onBack,
  onAllow,
  onLater,
  onHelp,
}: {
  onBack: () => void;
  onAllow: () => void;
  onLater: () => void;
  onHelp: () => void;
}) {
  return (
    <div className="relative h-full bg-[#F9F9F9] px-[18px] pt-5">
      <StatusBar />
      <MeasureTopBar title="Measure" onBack={onBack} action={<HelpCircle className="h-6 w-6 text-[#D45A59]" />} onAction={onHelp} />

      <div className="mt-[21px] flex flex-col items-center">
        <MeasureDial progress={15}>
          <div className="grid h-[92px] w-[104px] place-items-center">
            <BlackHeart />
          </div>
        </MeasureDial>
        <div className="mt-8 flex w-full gap-2">
          <MetricCard title="Heart Rate" value="--" suffix="BPM" />
          <MetricCard title="Stress" value="--" suffix="%" />
        </div>
      </div>

      <div className="absolute inset-0 bg-[rgba(0,0,0,0.5)]" />
      <div className="absolute inset-x-0 bottom-0 rounded-t-[20px] bg-white px-[18px] py-6">
        <h2 className="text-center text-[22px] font-semibold text-[#171717]">Camera permission</h2>
        <div className="mt-4 flex justify-center">
          <div className="grid h-[102px] w-[102px] place-items-center rounded-[16px] bg-[radial-gradient(circle_at_35%_30%,#D9D6FF_0%,#9E96F5_58%,#786FEA_100%)] text-white shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
            <Camera className="h-11 w-11 stroke-[1.8]" />
          </div>
        </div>
        <p className="mt-4 text-center text-[18px] leading-[1.45] text-[#3680FF]">
          Please allow access to the Camera to start measuring
        </p>
        <button
          onClick={onAllow}
          className="mt-4 h-[54px] w-full rounded-[16px] bg-[#3680FF] text-[18px] font-semibold text-white"
        >
          Continue
        </button>
        <button onClick={onLater} className="mt-4 w-full text-[17px] font-semibold text-[#3680FF]">
          Maybe later
        </button>
      </div>
    </div>
  );
}

function MeasurePrepareScreen({
  onBack,
  onHelp,
}: {
  onBack: () => void;
  onHelp: () => void;
}) {
  return (
    <div className="relative h-full bg-[#F9F9F9] px-[18px] pt-5">
      <StatusBar />
      <MeasureTopBar title="Measure" onBack={onBack} action={<HelpCircle className="h-6 w-6 text-[#3680FF]" />} onAction={onHelp} />

      <div className="mt-[21px] flex flex-col items-center">
        <MeasureDial progress={0} />

        <div className="mt-8 flex w-full gap-2">
          <MetricCard title="Heart Rate" value="--" suffix="BPM" />
          <MetricCard title="Stress" value="--" suffix="%" />
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 rounded-t-[24px] bg-white px-[18px] py-6">
        <h2 className="text-center text-[22px] font-semibold text-[#171717]">Measuring (0%)</h2>
        <div className="mt-4 flex justify-center">
          <div className="grid h-[54px] w-[60px] place-items-center">
            <HeartBadge value="?" small />
          </div>
        </div>
        <p className="mt-4 text-center text-[18px] font-medium text-[#3680FF]">Place your finger on camera</p>
        <p className="mt-2 text-center text-[18px] leading-[1.45] text-[#171717]">
          When the finger turns red, you&apos;re doing it right
        </p>
        <div className="mt-6 text-center text-[15px] font-medium text-[#B7B7B7]">Preparing camera...</div>
      </div>
    </div>
  );
}

function NotificationPermissionPrompt({
  onLater,
  onAllow,
}: {
  onLater: () => void;
  onAllow: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[130] flex items-center justify-center bg-[rgba(20,24,22,0.34)] px-6 backdrop-blur-[4px]"
    >
      <motion.div
        initial={{ scale: 0.96, y: 12, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.96, y: 12, opacity: 0 }}
        className="w-full max-w-[300px] rounded-[16px] bg-white px-5 py-5 shadow-[0_4px_12px_rgba(0,0,0,0.10)]"
      >
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#EAF2FF] text-[#5B86E5]">
          <Bell className="h-7 w-7 stroke-[2.2]" />
        </div>
        <div className="mt-4 text-center text-[20px] font-semibold tracking-[-0.03em] text-[#171717]">
          Allow notifications?
        </div>
        <p className="mt-2 text-center text-[15px] leading-[1.5] text-[#6D766F]">
          Turn on notifications so the app can remind you about measurements and health habits.
        </p>
        <div className="mt-5 flex gap-3">
          <button
            type="button"
            onClick={onLater}
            className="flex-1 rounded-full border border-[#D8E2DA] px-4 py-3 text-[15px] font-semibold text-[#6B756D]"
          >
            Later
          </button>
          <button
            type="button"
            onClick={onAllow}
            className="flex-1 rounded-full bg-[#5B86E5] px-4 py-3 text-[15px] font-semibold text-white"
          >
            Allow
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function MeasureRunningScreen({
  progress,
  heartRate,
  stress,
  onBack,
  onHelp,
  onNoSignal,
}: {
  progress: number;
  heartRate: number;
  stress: number;
  onBack: () => void;
  onHelp: () => void;
  onNoSignal: () => void;
}) {
  return (
    <div className="relative h-full bg-[#F9F9F9] px-[18px] pt-5">
      <StatusBar />
      <MeasureTopBar title="Measure" onBack={onBack} action={<HelpCircle className="h-6 w-6 text-[#3680FF]" />} onAction={onHelp} />

      <div className="mt-[21px] flex flex-col items-center">
        <MeasureDial progress={progress}>
          <HeartBadge value={String(Math.max(heartRate, 1))} />
        </MeasureDial>

        <div className="mt-8 flex w-full gap-2">
          <MetricCard title="Heart Rate" value={heartRate > 0 ? String(heartRate) : '--'} suffix="BPM" />
          <MetricCard title="Stress" value={stress > 0 ? String(stress) : '--'} suffix="%" />
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 rounded-t-[24px] bg-white px-[18px] py-6">
        <h2 className="text-center text-[22px] font-semibold text-[#171717]">Measuring ({progress}%)</h2>
        <p className="mt-4 text-center text-[18px] font-medium text-[#3680FF]">
          Measuring your heart rate. Keep it steady!
        </p>
        <div className="mt-5 flex justify-center">
          <WaveLine active />
        </div>
        <button onClick={onNoSignal} className="mt-5 w-full text-center text-[16px] font-medium text-[#3680FF]">
          Can&apos;t get a signal?
        </button>
      </div>
    </div>
  );
}

function MeasureTipsSheet({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-[150] bg-black/45"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 24 }}
        transition={{ duration: 0.18 }}
        className="absolute inset-x-0 bottom-0 h-[81%] rounded-t-[26px] bg-white px-[42px] pb-12 pt-7"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="text-center text-[22px] font-semibold tracking-[-0.03em] text-[#171717]">Measure Tips</div>

        <div className="mt-5 flex justify-center">
          <div className="relative flex h-[188px] w-[260px] items-center justify-center">
            <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2">
              <WaveLine />
            </div>
            <img
              src="/measure-tips-frame-2087326263.png"
              alt="Finger placement guide"
              className="relative z-10 h-[176px] w-[176px] object-contain"
              draggable={false}
            />
          </div>
        </div>

        <p className="mx-auto mt-2 max-w-[280px] text-center text-[14px] font-medium leading-[1.45] text-[#FF6C78]">
          When the finder turns red, you're doing it right
        </p>

        <div className="mt-5 space-y-4">
          {[
            'Put your finger over the phone camera but not on the flashlight which is hot.',
            "Stay calm and don't move until the measurement is done!",
            "Please make sure you are in good lighting or it's better to keep the flashlight on!",
          ].map((item, index) => (
            <div key={item} className="flex items-center gap-4">
              <div className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#5B86E5] text-[14px] font-semibold text-white">
                {index + 1}
              </div>
              <p className="text-[16px] leading-[1.45] text-[#171717]">{item}</p>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mx-auto mt-6 flex h-[48px] w-[324px] items-center justify-center rounded-[16px] bg-[#5B86E5] text-center text-[15px] font-semibold text-white"
        >
          Done
        </button>
      </motion.div>
    </motion.div>
  );
}

function MeasureResultScreen({
  heartRate,
  stress,
  timestamp,
  onBack,
  onDone,
  onOpenArticle,
  actionLabel = 'Done',
}: {
  heartRate: number;
  stress: number;
  timestamp: string;
  onBack: () => void;
  onDone: () => void;
  onOpenArticle: (article: InfoArticle) => void;
  actionLabel?: string;
}) {
  return (
    <div className="h-full overflow-y-auto bg-[linear-gradient(180deg,#F6FBF8_0%,#EEF6F1_100%)]">
      <div className="relative h-[321px] overflow-hidden bg-[linear-gradient(180deg,#6D97F0_0%,#5B86E5_24%,#4A73CF_56%,#3E63B8_100%)] px-[18px] pt-5 text-white">
        <div className="pointer-events-none absolute left-[-48px] top-[-36px] h-[140px] w-[140px] rounded-full bg-white/18 blur-[10px]" />
        <div className="pointer-events-none absolute right-[-22px] top-[112px] h-[108px] w-[108px] rounded-full bg-[#DCEEFF]/18 blur-[8px]" />
        <StatusBar light />
        <div className="mt-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={onBack}>
              <ArrowLeft className="h-6 w-6" />
            </button>
            <div className="headline-display text-[24px] font-semibold tracking-[-0.04em]">Result</div>
          </div>
          <button onClick={onDone} className="rounded-full bg-white/12 px-3 py-1.5 text-[16px] font-semibold text-white shadow-[0_8px_18px_rgba(28,54,43,0.12)]">
            {actionLabel}
          </button>
        </div>

        <div className="mt-5 flex">
          <div className="w-[192px]">
            <div className="rounded-[18px] border border-white/16 bg-[linear-gradient(180deg,rgba(255,255,255,0.22)_0%,rgba(255,255,255,0.12)_100%)] px-4 py-3 shadow-[0_18px_28px_rgba(36,64,53,0.12)] backdrop-blur-[8px]">
              <div className="text-[15px] font-semibold uppercase tracking-[0.08em] text-white/88">Health Condition</div>
              <div className="my-2.5 h-px bg-[rgba(255,255,255,0.28)]" />
              <InfoRow label="Heart Rate" value={heartRate} unit="BPM" />
              <InfoRow label="Stress" value={stress} unit="%" />
            </div>
            <div className="mt-3 text-[15px] text-white/88">{timestamp}</div>
          </div>
          <div className="relative ml-auto mt-1 h-[184px] w-[142px] shrink-0">
            <div className="absolute inset-x-3 bottom-[18px] h-[16px] rounded-full bg-[rgba(17,49,37,0.12)] blur-[8px]" />
            <img
              src="/doctor.png"
              alt="Doctor"
              className="relative z-10 h-full w-full object-contain object-bottom"
            />
          </div>
        </div>
      </div>

      <div className="relative z-10 -mt-[32px] rounded-t-[24px] bg-[linear-gradient(180deg,#F8FCFA_0%,#F0F6F2_100%)] px-[18px] py-5 shadow-[0_-10px_24px_rgba(50,78,64,0.06)]">
        <ResultCard
          title="Heart Rate"
          subtitle="Slow"
          badge={<MetricValue value={heartRate} unit="BPM" />}
          badgeClass="bg-[#EAF2FF] text-[#3E63B8]"
        >
          <RangeBar value={heartRate} />
        </ResultCard>

        <ExclusiveAdviceCard advice={exclusiveAdviceSets.heartRate} accentClass="bg-[linear-gradient(135deg,#6D97F0_0%,#3E63B8_100%)]" />

        <ResultCard title="Stress" subtitle="Medium" badge={<MetricValue value={stress} unit="%" />} badgeClass="bg-[#EAF2FF] text-[#3E63B8]">
          <p className="text-[16px] leading-[1.5] text-[#171717]">
            Your current stress level is within the health range, although slightly below the optimal level for adapting to pressure.
          </p>
        </ResultCard>

        <ResultCard title="Scientific Basis">
          <p className="text-[16px] leading-[1.5] text-[#171717]">
            We analyze your heart rate variability based on the measurements you take with the camera.
          </p>
          <p className="mt-4 text-[16px] leading-[1.5] text-[#171717]">
            7 000+ studies on PubMed show that heart rate variability reflects the activity of your stress response and recovery systems.
          </p>
          <p className="mt-4 text-[16px] leading-[1.5] text-[#3E63B8]">
            This app is not intended for medical use. All content is for informational purposes only.
          </p>
        </ResultCard>

        <ResultCard title="Recommended Reading">
          <ReadingRow title="Medications for Hypertension" onClick={() => onOpenArticle(infoArticleLookup['bp-medications']!)} />
          <ReadingRow title="Types of Hypertension" className="mt-3" onClick={() => onOpenArticle(infoArticleLookup['bp-types']!)} />
        </ResultCard>
      </div>
    </div>
  );
}

function MeasureTimeoutScreen({
  onRetry,
  onLater,
}: {
  onRetry: () => void;
  onLater: () => void;
}) {
  return (
    <div className="h-full bg-white px-[18px] pt-5">
      <StatusBar />
      <div className="mt-[52px] flex flex-col items-center">
        <h2 className="text-center text-[22px] font-semibold leading-[1.36] text-[#171717]">
          We can&apos;t get a good signal.
          <br />
          Let&apos;s try again
        </h2>

        <div className="mt-5 flex h-[186px] w-[324px] items-center justify-center">
          <PhoneGuideIllustration />
        </div>

        <TipsList
          className="mt-5"
          items={[
            "Stay calm and don't move",
            'Press your finger to cover the back camera',
            "Don't talk and breathe naturally",
          ]}
        />

        <NativeAdPlaceholder className="mt-4" />

        <button
          onClick={onRetry}
          className="mt-6 h-[54px] w-[324px] rounded-[16px] bg-[#3680FF] text-[18px] font-semibold text-white"
        >
          Measure again
        </button>
        <button onClick={onLater} className="mt-4 text-[18px] font-semibold text-[#3680FF]">
          Maybe later
        </button>
      </div>
    </div>
  );
}

function MeasureTopBar({
  title,
  onBack,
  action,
  onAction,
}: {
  title: string;
  onBack: () => void;
  action?: ReactNode;
  onAction?: () => void;
}) {
  return (
    <div className="mt-5 flex h-11 items-center gap-3">
      <button onClick={onBack} className="text-[#171717]">
        <ArrowLeft className="h-6 w-6" />
      </button>
      <div className="flex-1 text-[20px] font-medium text-[#171717]">{title}</div>
      {action && onAction ? <button onClick={onAction}>{action}</button> : <div className="h-6 w-6" />}
    </div>
  );
}

function MeasureDial({
  progress,
  children,
}: {
  progress: number;
  children?: ReactNode;
}) {
  const circumference = 2 * Math.PI * 86;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative h-[214px] w-[215px]">
      <svg viewBox="0 0 215 214" className="h-full w-full -scale-x-100">
        <circle cx="107.5" cy="107" r="86" fill="none" stroke="#D6E5FF" strokeWidth="14" />
        <circle
          cx="107.5"
          cy="107"
          r="86"
          fill="none"
          stroke="#3C7BF4"
          strokeLinecap="round"
          strokeWidth="14"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform="rotate(-90 107.5 107)"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">{children}</div>
    </div>
  );
}

function MetricCard({
  title,
  value,
  suffix,
}: {
  title: string;
  value: string;
  suffix: string;
}) {
  return (
    <div className="soft-card flex-1 rounded-[20px] px-4 py-4">
      <div className="text-[18px] font-semibold text-[#183128]">{title}</div>
      <div className="mt-2 flex items-baseline">
        <div className="health-value text-[#5E93D6]">{value}</div>
        <div className="text-[18px] leading-none text-[#8AA195]">{suffix}</div>
      </div>
    </div>
  );
}

function HeartBadge({ value, small }: { value: string; small?: boolean }) {
  const width = small ? 60 : 104;
  const height = small ? 54 : 92;

  return (
    <svg width={width} height={height} viewBox="0 0 104 92" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="heartBadge" x1="20" y1="14" x2="79" y2="84" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FF7E73" />
          <stop offset="1" stopColor="#F54F5B" />
        </linearGradient>
      </defs>
      <path
        d="M52.6 83.5C30.7 67.8 18 56 18 38.1 18 26.7 27 17.5 38 17.5c6.7 0 12.8 3.2 16.7 8.4 4-5.2 10.1-8.4 16.9-8.4 11 0 20 9.2 20 20.6 0 17.9-12.8 29.7-34.7 45.4-1 0.7-3.3 0.8-4.3 0Z"
        fill="url(#heartBadge)"
      />
      {!small && (
        <text x="52" y="56" textAnchor="middle" fill="white" fontSize="21" fontWeight="600">
          {value}
        </text>
      )}
    </svg>
  );
}

function BlackHeart() {
  return (
    <svg width="88" height="78" viewBox="0 0 88 78" fill="none" aria-hidden="true">
      <path
        d="M44.6 72.4C25.9 57.9 15 47.7 15 33.6 15 23.8 22.7 16 32.2 16c5.8 0 10.9 2.8 14.1 7.2 3.3-4.4 8.5-7.2 14.2-7.2 9.6 0 17.4 7.8 17.4 17.6 0 14.1-10.9 24.3-29.6 38.8-1 0.8-2.7 0.8-3.7 0Z"
        fill="#151515"
      />
    </svg>
  );
}

function WaveLine({ active }: { active?: boolean }) {
  return (
    <svg width="324" height="130" viewBox="0 0 324 130" fill="none" aria-hidden="true">
      <path d="M0 85H110L118 72L128 85L138 85L145 98L151 18L160 130L172 85H214L222 74L230 85H324" stroke="#E0E0E0" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      {active && <path d="M110 85L118 72L128 85L138 85L145 98L151 18" stroke="#FF6A6A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  );
}

function TipsList({
  items,
  className = '',
  markerClass = 'bg-[#3680FF]',
}: {
  items: string[];
  className?: string;
  markerClass?: string;
}) {
  return (
    <div className={`w-[324px] space-y-4 ${className}`}>
      {items.map((item, index) => (
        <div key={item} className="flex items-start gap-3">
          <div className={`mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full text-[14px] font-semibold text-white ${markerClass}`}>
            {index + 1}
          </div>
          <p className="text-[16px] leading-[1.5] text-[#171717]">{item}</p>
        </div>
      ))}
    </div>
  );
}

function MetricValue({ value, unit }: { value: number | string; unit: string }) {
  return (
    <span className="inline-flex items-baseline gap-0.5 leading-none">
      <span>{value}</span>
      <span className="text-[0.78em] leading-none">{unit}</span>
    </span>
  );
}

function FormattedMetricText({ text }: { text: string }) {
  const match = text.match(/^(.+?)\s*(BPM|mmol\/L|mmHg|kg)$/i);

  if (!match) {
    return <>{text}</>;
  }

  return <MetricValue value={match[1].trim()} unit={match[2]} />;
}

function InfoRow({ label, value, unit }: { label: string; value: number | string; unit: string }) {
  return (
    <div className="mt-1 flex items-center justify-between text-[16px]">
      <span>{label}</span>
      <span className="font-medium">
        <MetricValue value={value} unit={unit} />
      </span>
    </div>
  );
}

function ResultCard({
  title,
  subtitle,
  badge,
  badgeClass,
  children,
}: {
  title: string;
  subtitle?: string;
  badge?: ReactNode;
  badgeClass?: string;
  children?: ReactNode;
}) {
  return (
    <div className="soft-card mt-4 rounded-[22px] p-4">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-[20px] font-semibold text-[#183128]">{title}</div>
          {subtitle && <div className="mt-1 text-[15px] font-semibold text-[#5E93D6]">{subtitle}</div>}
        </div>
        {badge && (
          <div className={`rounded-[15px] px-3 py-3 text-[20px] font-semibold ${badgeClass ?? ''}`}>{badge}</div>
        )}
      </div>
      <div className="mt-4">{children}</div>
    </div>
  );
}

function SimulatedInterstitialAd({
  open,
  onBack,
  accentClass = 'bg-[#5B86E5]',
}: {
  open: boolean;
  onBack: () => void;
  accentClass?: string;
}) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/55 px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="w-full max-w-[360px] overflow-hidden rounded-[28px] bg-white shadow-[0_24px_80px_rgba(0,0,0,0.28)]"
            initial={{ y: 28, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            <div className="bg-[linear-gradient(180deg,#202020_0%,#383838_100%)] px-5 pb-6 pt-4 text-white">
              <div className="flex items-center justify-between">
                <button onClick={onBack} className="flex items-center gap-2 text-[14px] font-medium text-white">
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back</span>
                </button>
                <div className="rounded-full bg-white/10 px-3 py-1 text-[12px] font-medium tracking-[0.18em] text-white/85">
                  AD
                </div>
              </div>
              <div className="mt-6">
                <div className="text-[28px] font-semibold leading-[1.1]">Premium Health Guide</div>
                <p className="mt-3 max-w-[260px] text-[15px] leading-[1.5] text-white/78">
                  Unlock focused tips, calmer routines, and better daily habits with one tap.
                </p>
              </div>
            </div>

            <div className="px-5 pb-5 pt-4">
              <div className="rounded-[22px] bg-[#F5F7F6] p-4">
                <div className="flex items-center gap-3">
                  <div className={`grid h-12 w-12 place-items-center rounded-[16px] text-white ${accentClass}`}>
                    <HeartPulse className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-[18px] font-semibold text-[#171717]">Smart Daily Insights</div>
                    <div className="mt-1 text-[13px] leading-[1.45] text-[#989898]">Gentle reminders, useful education, and better tracking habits.</div>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                  <div className="rounded-[18px] bg-white px-3 py-4">
                    <div className="text-[22px] font-semibold text-[#171717]">7d</div>
                    <div className="mt-1 text-[12px] text-[#A4A4A4]">Trial tips</div>
                  </div>
                  <div className="rounded-[18px] bg-white px-3 py-4">
                    <div className="text-[22px] font-semibold text-[#171717]">24/7</div>
                    <div className="mt-1 text-[12px] text-[#A4A4A4]">Access</div>
                  </div>
                  <div className="rounded-[18px] bg-white px-3 py-4">
                    <div className="text-[22px] font-semibold text-[#171717]">4.9</div>
                    <div className="mt-1 text-[12px] text-[#A4A4A4]">Rating</div>
                  </div>
                </div>
              </div>

              <button className={`mt-5 flex h-[54px] w-full items-center justify-center rounded-full text-[17px] font-semibold text-white ${accentClass}`}>
                Learn More
              </button>
              <div className="mt-3 text-center text-[13px] leading-[1.45] text-[#A4A4A4]">
                Tap Back to close this ad and continue to your exclusive advice.
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function ExclusiveAdviceCard({
  advice,
  accentClass = 'bg-[#5B86E5]',
  className = 'mt-4',
}: {
  advice: AdviceItem[];
  accentClass?: string;
  className?: string;
}) {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isExpanded, setIsExpanded] = useState(true);
  const [showAd, setShowAd] = useState(false);

  const handleUnlock = () => {
    setShowAd(false);
    setIsUnlocked(true);
    setIsExpanded(true);
  };

  return (
    <>
      <div className={`soft-card ${className} rounded-[24px] p-5`}>
        <div className="flex items-start justify-between gap-4">
          <div className="text-[20px] font-semibold text-[#171717]">Exclusive Advice</div>
          {isUnlocked ? (
            <button
              onClick={() => setIsExpanded((value) => !value)}
              className="grid h-9 w-9 place-items-center rounded-full bg-[#EDF6F0]"
              aria-label={isExpanded ? 'Collapse advice' : 'Expand advice'}
            >
              <ChevronRight className={`h-5 w-5 text-[#42BF78] transition-transform ${isExpanded ? '-rotate-90' : 'rotate-90'}`} />
            </button>
          ) : null}
        </div>

        {!isUnlocked ? (
          <div className="relative mt-5 overflow-hidden rounded-[20px] bg-[#A6A6A6] px-6 py-7 text-center text-white">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.24),transparent_32%),linear-gradient(180deg,rgba(110,110,110,0.92)_0%,rgba(160,160,160,0.92)_100%)]" />
            <div className="absolute inset-0 backdrop-blur-[2px]" />
            <div className="relative">
              <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-white/15">
                <Lock className="h-6 w-6 text-[#FFD23E]" />
              </div>
              <p className="mt-5 text-[17px] font-medium leading-[1.35]">Watch Ads to see exclusive advice.</p>
              <button
                onClick={() => setShowAd(true)}
                className={`mt-6 h-[56px] w-full rounded-full text-[18px] font-semibold text-white shadow-[0_14px_28px_rgba(79,165,111,0.24)] ${accentClass}`}
              >
                View Now
              </button>
            </div>
          </div>
        ) : null}

        {isUnlocked && isExpanded ? (
          <div className="mt-7 space-y-8">
            {advice.map((item) => (
              <div key={item.heading}>
                <div className="flex items-start gap-3">
                  <span className="mt-[5px] text-[22px] leading-none text-[#171717]">•</span>
                  <div className="flex-1">
                    <div className="text-[18px] font-semibold leading-[1.35] text-[#171717]">{item.heading}</div>
                    <p className="mt-4 text-[16px] leading-[1.65] text-[#B4B4B4]">{item.body}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </div>

      <SimulatedInterstitialAd open={showAd} onBack={handleUnlock} accentClass={accentClass} />
    </>
  );
}

function RangeBar({ value }: { value: number }) {
  const clamped = Math.max(60, Math.min(100, value));
  const left = ((clamped - 60) / 40) * 100;

  return (
    <div>
      <div className="relative h-9">
        <div className="absolute top-[10px] h-[18px] w-full rounded-[16px] bg-[linear-gradient(90deg,#6596FF_0%,#29F500_50%,#F95959_100%)]" />
        <div className="absolute top-[3px] h-[30px] w-1 rounded-[3px] border border-white bg-[#5FA0E4]" style={{ left: `calc(${left}% - 2px)` }} />
      </div>
      <div className="mt-1 flex justify-between px-3 text-[16px] text-[#B7B7B7]">
        <span>60</span>
        <span>100</span>
      </div>
    </div>
  );
}

function ReadingRow({ title, className = '', onClick }: { title: string; className?: string; onClick?: () => void }) {
  const Wrapper = onClick ? 'button' : 'div';

  return (
    <Wrapper onClick={onClick} className={`flex w-full items-center gap-3 text-left ${className}`}>
      <p className="flex-1 text-[16px] leading-[1.4] text-[#171717]">{title}</p>
      <div className="h-16 w-[82px] rounded-[6px] bg-[linear-gradient(135deg,#F0F3FA_0%,#D7DEE9_100%)]" />
    </Wrapper>
  );
}

function HeroSectionCard({ card, onClick }: { card: HeroCard; onClick: () => void }) {
  return (
    <div className={`h-[120px] rounded-[8px] px-[12px] py-[16px] ${card.cardClass}`}>
      <div className="flex h-full items-start justify-between">
        <div className="w-[153px]">
          <h2 className={`max-w-none whitespace-nowrap text-[22px] font-extrabold leading-[1.06] tracking-[-0.05em] ${card.titleClass}`}>
            {card.title}
          </h2>
          <button
            onClick={onClick}
            className={`mt-[12px] flex h-[42px] w-[153px] items-center justify-between rounded-full px-[14px] text-[16px] font-medium text-white ${card.buttonClass}`}
          >
            <span>{card.button}</span>
            <ChevronRight className="h-4 w-4 stroke-[2.4]" />
          </button>
        </div>
        <div className="grid h-[92px] w-[120px] shrink-0 place-items-center">{card.art}</div>
      </div>
    </div>
  );
}

function ReminderTypeIcon({
  type,
  className = 'h-10 w-10',
}: {
  type: 'Blood Pressure' | 'Blood Sugar' | 'Heart Rate' | 'Weight & BMI' | 'Hydrate';
  className?: string;
}) {
  const src =
    type === 'Blood Pressure'
      ? '/home-icons/blood-pressure.png'
      : type === 'Blood Sugar'
        ? '/home-icons/blood-sugar.png'
        : type === 'Heart Rate'
          ? '/home-icons/heart-rate.png'
          : type === 'Weight & BMI'
            ? '/home-icons/bmi.png'
            : '/home-icons/hydrate.png';

  return <img src={src} alt={type} className={`${className} object-contain`} draggable={false} />;
}

function HomeHeroArt({ src, alt }: { src: string; alt: string }) {
  return <img src={src} alt={alt} className="h-[92px] w-[112px] object-contain" draggable={false} />;
}

function CuteHeartHeroArt() {
  return (
    <svg width="128" height="116" viewBox="0 0 128 116" fill="none" aria-label="Heart Rate">
      <defs>
        <radialGradient id="cuteHeartBody" cx="0" cy="0" r="1" gradientTransform="translate(88 24) rotate(130) scale(82 76)">
          <stop stopColor="#FFB9BF" />
          <stop offset="0.55" stopColor="#F65F78" />
          <stop offset="1" stopColor="#D93F67" />
        </radialGradient>
        <linearGradient id="cuteHeartShadow" x1="18" y1="89" x2="110" y2="89" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8DB8E8" stopOpacity="0" />
          <stop offset="0.5" stopColor="#5B86E5" stopOpacity="0.28" />
          <stop offset="1" stopColor="#8DB8E8" stopOpacity="0" />
        </linearGradient>
      </defs>
      <ellipse cx="64" cy="92" rx="44" ry="10" fill="url(#cuteHeartShadow)" />
      <path
        d="M64.4 91.5C39.2 76.4 22.8 62.8 22.8 42.1c0-13.2 10.7-24 23.7-24 7.5 0 14.1 3.6 18.2 9.1 4.2-5.5 10.8-9.1 18.3-9.1 13 0 23.7 10.8 23.7 24 0 20.7-16.4 34.3-41.6 49.4-.2.1-.5.1-.7 0Z"
        fill="url(#cuteHeartBody)"
      />
      <path d="M42 24c6-5 14-7 22-3" stroke="white" strokeWidth="5" strokeLinecap="round" opacity="0.42" />
      <circle cx="49" cy="50" r="4" fill="#24334B" />
      <circle cx="79" cy="50" r="4" fill="#24334B" />
      <circle cx="39" cy="59" r="5" fill="#FF9BB0" opacity="0.9" />
      <circle cx="89" cy="59" r="5" fill="#FF9BB0" opacity="0.9" />
      <path d="M55 64c4.4 4 13.3 4 17.8 0" stroke="#24334B" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M34 74h18l5-7 7 14 7-26 6 19h16" stroke="white" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="112" cy="23" r="5" fill="#7CCFD0" opacity="0.8" />
      <circle cx="18" cy="25" r="3.5" fill="#B9D8FF" opacity="0.9" />
    </svg>
  );
}

function HomeQuickArt({ src, alt }: { src: string; alt: string }) {
  return <img src={src} alt={alt} className="h-[68px] w-[68px] object-contain object-center" draggable={false} />;
}

function BottomNavItem({
  label,
  icon,
  active,
  onClick,
}: {
  label: string;
  icon: ReactNode;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button onClick={onClick} className="w-[48px] text-center">
      <div className={`mx-auto w-fit ${active ? 'text-[#5B86E5]' : 'text-[#B9C6D8]'}`}>{icon}</div>
      <div className={`mt-1.5 text-[12px] font-semibold ${active ? 'text-[#5B86E5]' : 'text-[#B9C6D8]'}`}>{label}</div>
    </button>
  );
}

function PrimaryBottomNav({
  active,
  onSelect,
}: {
  active: 'home' | 'tracker' | 'info' | 'settings';
  onSelect: (tab: 'home' | 'tracker' | 'info' | 'settings') => void;
}) {
  return (
      <div className="nav-shell absolute inset-x-0 bottom-0 z-[120] rounded-t-[24px] px-[20px] pb-4 pt-3">
        <div className="flex items-start justify-between">
        <BottomNavItem
          label="Home"
          active={active === 'home'}
          icon={<HeartPulse className="h-6 w-6 stroke-[1.9]" />}
          onClick={() => onSelect('home')}
        />
        <BottomNavItem
          label="Tracker"
          active={active === 'tracker'}
          icon={<ChartNoAxesCombined className="h-6 w-6 stroke-[1.9]" />}
          onClick={() => onSelect('tracker')}
        />
        <BottomNavItem
          label="Info"
          active={active === 'info'}
          icon={<ClipboardList className="h-6 w-6 stroke-[1.9]" />}
          onClick={() => onSelect('info')}
        />
        <BottomNavItem
          label="Settings"
          active={active === 'settings'}
          icon={<Settings className="h-6 w-6 stroke-[1.9]" />}
          onClick={() => onSelect('settings')}
        />
      </div>
    </div>
  );
}

function TrackerCard({
  title,
  value,
  subtitle,
  accent,
  onClick,
}: {
  title: string;
  value: string;
  subtitle: string;
  accent: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="soft-card rounded-[20px] p-4 text-left"
    >
      <div className={`inline-flex rounded-full px-3 py-1 text-[12px] font-semibold ${accent}`}>{title}</div>
      <div className="health-value mt-4 text-[#183128]">
        <FormattedMetricText text={value} />
      </div>
      <div className="mt-2 text-[13px] text-[#6E877B]">{subtitle}</div>
    </button>
  );
}

function TrackerValueCol({
  label,
  value,
  unit,
}: {
  label: string;
  value: number;
  unit: string;
}) {
  return (
    <div className="text-center">
      <div className="text-[14px] text-[#8B8B8B]">{label}</div>
      <div className="mt-2 text-[20px] font-semibold leading-none text-[#1A1A1A]">{value}</div>
      <div className="mt-3 text-[12px] text-[#8B8B8B]">{unit}</div>
    </div>
  );
}

function TrackerHistoryCard({
  status,
  sys,
  dia,
  pulse,
  tags,
  compact,
  time,
  onClick,
}: {
  status: string;
  sys: number;
  dia: number;
  pulse: number;
  tags?: string[];
  compact?: boolean;
  time?: string;
  onClick: () => void;
}) {
  return (
    <button onClick={onClick} className="flex w-full items-start gap-4 text-left">
      <div className="w-[56px] shrink-0 text-center">
        <div className="health-value text-[#171717]">{sys}</div>
        <div className="health-value mt-1 text-[#171717]">{dia}</div>
        <div className="mt-2 text-[12px] text-[#8B8B8B]">mmHg</div>
      </div>
      <div className={`w-1 shrink-0 rounded-full ${compact ? 'h-[88px]' : 'h-[184px]'} ${status === 'Normal' ? 'bg-[#5B86E5]' : 'bg-[#E56F4B]'}`} />
      <div className="min-w-0 flex-1">
        <div className="text-[18px] font-semibold leading-[1.2] text-[#171717]">{status}</div>
        <div className="mt-2 text-[14px] text-[#171717]">Pulse:{pulse} BPM</div>
        {!compact && tags ? (
          <div className="mt-3 grid grid-cols-2 gap-2">
            {tags.map((tag, index) => (
              <div key={`${tag}-${index}`} className="rounded-[8px] bg-[#F3F3F3] px-2 py-2 text-center text-[12px] text-[#444]">
                {tag}
              </div>
            ))}
          </div>
        ) : null}
        <div className="mt-3 text-[12px] text-[#8B8B8B]">{time ?? '2024-01-01 12:12'}</div>
      </div>
      <ChevronRight className="mt-8 h-5 w-5 shrink-0 text-[#A7A7A7]" />
    </button>
  );
}

function TrackerMetricChip({
  label,
  value,
  unit,
}: {
  label: string;
  value: string;
  unit: string;
}) {
  return (
    <div className="rounded-[16px] bg-white px-3 py-4 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
      <div className="text-[16px] font-medium text-[#171717]">{label}</div>
      <div className="mt-2 flex items-baseline gap-1">
        <span className="text-[18px] font-semibold leading-none text-[#5B86E5]">{value}</span>
        <span className="text-[12px] leading-none text-[#A5A5A5]">{unit}</span>
      </div>
    </div>
  );
}

function TrackerSugarHistoryCard({
  value,
  state,
  mild,
  onClick,
}: {
  value: string;
  state: string;
  mild?: boolean;
  onClick: () => void;
}) {
  return (
    <button onClick={onClick} className="flex w-full items-start gap-4 text-left">
      <div className="w-[56px] shrink-0 text-center">
        <div className="health-value text-[#171717]">{value}</div>
        <div className="mt-2 text-[12px] text-[#8B8B8B]">mmol/L</div>
      </div>
      <div className={`w-1 shrink-0 rounded-full ${mild ? 'bg-[#5B86E5]' : 'bg-[#FF8E62]'} h-[88px]`} />
      <div className="min-w-0 flex-1">
        <div className="text-[18px] font-semibold leading-[1.2] text-[#171717]">{state}</div>
        <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#FFF7E8] px-2 py-1 text-[12px] text-[#6B6B6B]">
          <span className="text-[#FFB84D]">?</span>
          <span>Defualt</span>
        </div>
        <div className="mt-3 text-[12px] text-[#8B8B8B]">2024-01-01 12:12</div>
      </div>
      <ChevronRight className="mt-8 h-5 w-5 shrink-0 text-[#A7A7A7]" />
    </button>
  );
}

function TrackerMiniSummaryCard({
  title,
  leftLabel,
  midLabel,
  rightLabel,
  leftValue,
  midValue,
  rightValue,
  unit,
}: {
  title: string;
  leftLabel: string;
  midLabel: string;
  rightLabel: string;
  leftValue: number;
  midValue: number;
  rightValue: number;
  unit?: string;
}) {
  return (
    <div className="rounded-[16px] bg-white p-3 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
      <div className="flex items-center justify-between px-2">
        <div className="text-[18px] font-semibold text-[#171717]">{title}</div>
        {unit ? <div className="text-[14px] text-[#5B86E5]">{unit}</div> : null}
      </div>
      <div className="mt-4 grid grid-cols-3 gap-3 px-2">
        <div>
          <div className="text-[12px] text-[#979797]">{leftLabel}</div>
          <div className="mt-2 text-[18px] font-semibold text-[#171717]">{leftValue}</div>
        </div>
        <div>
          <div className="text-[12px] text-[#979797]">{midLabel}</div>
          <div className="mt-2 text-[18px] font-semibold text-[#171717]">{midValue}</div>
        </div>
        <div>
          <div className="text-[12px] text-[#979797]">{rightLabel}</div>
          <div className="mt-2 text-[18px] font-semibold text-[#171717]">{rightValue}</div>
        </div>
      </div>
      <div className="mt-4 rounded-[16px] bg-[#F7F7F7] p-3">
        <div className="relative h-[122px]">
          {[12, 4, 3, 2, 1, 0].map((tick, index) => (
            <div key={tick} className="absolute inset-x-0" style={{ top: `${index * 20}px` }}>
              <div className="flex items-center gap-3 text-[12px] text-[#A3A3A3]">
                <span className="w-4">{tick}</span>
                <div className="h-px flex-1 bg-[#ECECEC]" />
              </div>
            </div>
          ))}
          <div className="absolute bottom-4 left-[80px]">
            <div className="text-center text-[11px] text-[#989898]">3.0</div>
            <div className="mx-auto mt-1 h-[45px] w-[12px] rounded-full bg-[#7CE68B]" />
            <div className="mt-2 text-center text-[11px] text-[#B0B0B0]">12.20</div>
          </div>
          <div className="absolute bottom-4 left-[140px]">
            <div className="text-center text-[11px] text-[#989898]">3.0</div>
            <div className="mx-auto mt-1 h-[45px] w-[12px] rounded-full bg-[#7CE68B]" />
            <div className="mt-2 text-center text-[11px] text-[#B0B0B0]">12.20</div>
          </div>
          <div className="absolute bottom-4 left-[200px]">
            <div className="text-center text-[11px] text-[#F58B61]">9.7</div>
            <div className="mx-auto mt-1 h-[78px] w-[12px] rounded-full bg-[#FFB08E]" />
            <div className="mt-2 text-center text-[11px] text-[#B0B0B0]">12.20</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SettingsMenuRow({
  title,
  subtitle,
  accent,
  icon,
  trailing,
  onClick,
}: {
  title: string;
  subtitle: string;
  accent: string;
  icon: ReactNode;
  trailing: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-center gap-3 rounded-[16px] bg-[#F8FBF9] px-4 py-4 text-left transition hover:bg-[#F3F8F4]"
    >
      <div className={`grid h-11 w-11 shrink-0 place-items-center rounded-[14px] ${accent}`}>{icon}</div>
      <div className="min-w-0 flex-1">
        <div className="text-[15px] font-semibold text-[#171717]">{title}</div>
        <div className="mt-1 text-[12px] leading-[1.4] text-[#8D9791]">{subtitle}</div>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-[12px] font-semibold text-[#5B86E5]">{trailing}</span>
        <ChevronRight className="h-5 w-5 text-[#B7C0BA]" />
      </div>
    </button>
  );
}

function SettingsGroupCard({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="soft-card rounded-[20px] px-3 py-4">
      <div className="px-1 text-[13px] font-semibold uppercase tracking-[0.12em] text-[#789082]">{title}</div>
      <div className="mt-4 space-y-5">{children}</div>
    </div>
  );
}

function SettingsListRow({
  title,
  icon,
  suffix,
  onClick,
}: {
  title: string;
  icon: ReactNode;
  suffix?: string;
  onClick: () => void;
}) {
  return (
    <button onClick={onClick} className="flex w-full items-center gap-3 px-1 text-left">
      <div className="grid h-[30px] w-[30px] shrink-0 place-items-center text-[#171717]">{icon}</div>
      <div className="flex-1 text-[16px] font-medium text-[#171717]">{title}</div>
      {suffix ? <div className="text-[13px] text-[#8F9893]">{suffix}</div> : null}
      <ChevronRight className="h-5 w-5 text-[#AAB3AE]" />
    </button>
  );
}

function SettingsToggleRow({
  title,
  icon,
  enabled,
  onToggle,
}: {
  title: string;
  icon: ReactNode;
  enabled: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-center gap-3 px-1">
      <div className="grid h-[30px] w-[30px] shrink-0 place-items-center text-[#171717]">{icon}</div>
      <div className="flex-1 text-[16px] font-medium text-[#171717]">{title}</div>
      <button
        onClick={onToggle}
        className={`h-7 w-[46px] rounded-full p-[2px] transition ${enabled ? 'bg-[#5B86E5]' : 'bg-[#D7DDD8]'}`}
      >
        <div className={`h-[24px] w-[24px] rounded-full bg-white transition ${enabled ? 'translate-x-[18px]' : 'translate-x-0'}`} />
      </button>
    </div>
  );
}

function ProfileAvatar({
  gender,
  active,
}: {
  gender: 'Male' | 'Female';
  active?: boolean;
}) {
  const imageSrc = gender === 'Male' ? '/launch-guides/male.png' : '/launch-guides/female.png';
  return (
    <div
      className={`grid h-[76px] w-[76px] place-items-center rounded-full ${
        active ? 'border-2 border-[#5B86E5] bg-[#EEF4FF]' : 'border border-transparent bg-[#F7F7F7]'
      }`}
    >
      <img src={imageSrc} alt={gender} className="h-[58px] w-[58px] rounded-full object-cover" draggable={false} />
    </div>
  );
}

function ProfileFieldRow({
  label,
  value,
  onClick,
}: {
  label: string;
  value: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex h-[54px] w-full items-center justify-between rounded-[8px] border border-[#D8DDD9] bg-white px-4 text-left shadow-[0_4px_12px_rgba(0,0,0,0.10)]"
    >
      <span className="text-[16px] font-medium text-[#171717]">{label}</span>
      <div className="flex items-center gap-1 text-[#B8B8B8]">
        <span className="text-[16px]">{value}</span>
        <ChevronRight className="h-5 w-5" />
      </div>
    </button>
  );
}

function SettingsOptionRow({
  title,
  subtitle,
  selected,
  onClick,
}: {
  title: string;
  subtitle: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex w-full items-center justify-between rounded-[8px] px-4 py-4 text-left transition shadow-[0_4px_12px_rgba(0,0,0,0.10)] ${
        selected ? 'bg-[#EAF8F0]' : 'bg-[#F8FBF9]'
      }`}
    >
      <div>
        <div className={`text-[15px] font-semibold ${selected ? 'text-[#267A49]' : 'text-[#171717]'}`}>{title}</div>
        <div className="mt-1 text-[12px] text-[#8D9791]">{subtitle}</div>
      </div>
      <div className={`grid h-6 w-6 place-items-center rounded-full border-2 ${selected ? 'border-[#5B86E5] bg-[#5B86E5]' : 'border-[#D6DED8] bg-white'}`}>
        {selected && <Check className="h-3.5 w-3.5 text-white" />}
      </div>
    </button>
  );
}

function PolicyBlock({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-[16px] border border-[#E2EEE6] bg-[linear-gradient(180deg,#FAFCFB_0%,#F3F8F5_100%)] px-4 py-4">
      <div className="text-[15px] font-semibold text-[#183128]">{title}</div>
      <div className="mt-2 text-[13px] leading-[1.6] text-[#6F7A73]">{body}</div>
    </div>
  );
}

function AboutRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-[16px] border border-[#E2EEE6] bg-[linear-gradient(180deg,#FAFCFB_0%,#F3F8F5_100%)] px-4 py-3">
      <div className="text-[13px] font-medium text-[#87918B]">{label}</div>
      <div className="max-w-[180px] text-right text-[13px] font-semibold text-[#183128]">{value}</div>
    </div>
  );
}

function MiniMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[18px] border border-[#E3EFE7] bg-[linear-gradient(180deg,#FCFDFC_0%,#F4F8F6_100%)] px-2 py-3 text-center">
      <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#97A09A]">{label}</div>
      <div className="mt-2 text-[18px] font-bold leading-none text-[#183128]">{value}</div>
    </div>
  );
}

function InfoFeaturedArticleCard({
  article,
  onClick,
}: {
  key?: string;
  article: InfoArticle;
  onClick: () => void;
}) {
  const accent = infoCategoryAccent(article.category);

  return (
    <button
      onClick={onClick}
      className="mt-5 w-full overflow-hidden rounded-[22px] bg-white text-left shadow-[0_16px_34px_rgba(63,88,120,0.12)]"
    >
      <div className={`relative h-[136px] overflow-hidden ${accent.heroClass}`}>
        {article.imageSrc ? (
          <img src={article.imageSrc} alt="" className="h-full w-full object-cover" draggable={false} />
        ) : (
          <InfoHeroArt compact />
        )}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,38,64,0.05)_0%,rgba(20,38,64,0.34)_100%)]" />
        <div className="absolute left-4 top-4 rounded-full bg-white/92 px-3 py-1 text-[12px] font-semibold text-[#3E63B8] shadow-[0_6px_14px_rgba(30,54,86,0.12)]">
          Featured
        </div>
      </div>
      <div className="px-4 pb-4 pt-3">
        <div className="flex items-center gap-2">
          <span className={`rounded-full px-3 py-1 text-[11px] font-semibold ${accent.chipClass}`}>{article.category}</span>
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#8A98AB]">
            <Clock3 className="h-3.5 w-3.5" />
            {article.readTime}
          </span>
        </div>
        <div className="mt-3 text-[19px] font-bold leading-[1.2] text-[#171717]">{article.title}</div>
        <div className="mt-2 line-clamp-2 text-[13px] font-medium leading-[1.45] text-[#70849F]">{article.excerpt}</div>
      </div>
    </button>
  );
}

function InfoArticleCard({
  article,
  onClick,
}: {
  key?: string;
  article: InfoArticle;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="soft-card flex w-full items-center gap-3 rounded-[20px] px-4 py-3 text-left"
    >
      <div className="min-w-0 flex-1">
        <div className="text-[16px] font-medium leading-[1.55] tracking-[-0.03em] text-[#183128]">{article.title}</div>
      </div>
      <InfoArticleThumb art={article.art} imageSrc={article.imageSrc} />
    </button>
  );
}

function InfoArticleThumb({ art, imageSrc }: { art: InfoArticle['art']; imageSrc?: string }) {
  if (imageSrc) {
    return (
      <img
        src={imageSrc}
        alt=""
        className="h-[84px] w-[112px] shrink-0 rounded-[14px] object-cover"
        draggable={false}
      />
    );
  }

  const shellClass =
    art === 'doctor'
      ? 'bg-[linear-gradient(135deg,#F8F0EC_0%,#F2E5DB_100%)]'
      : art === 'monitor'
        ? 'bg-[linear-gradient(135deg,#F1F2E9_0%,#DDE8D8_100%)]'
        : art === 'family'
          ? 'bg-[linear-gradient(135deg,#E9ECE7_0%,#F6F7F3_100%)]'
          : art === 'produce'
            ? 'bg-[linear-gradient(135deg,#B37A47_0%,#EFD27A_100%)]'
            : art === 'kitchen'
              ? 'bg-[linear-gradient(135deg,#F6DFC4_0%,#E9A768_100%)]'
              : art === 'heart'
                ? 'bg-[linear-gradient(135deg,#F4EEF8_0%,#DCD2F8_100%)]'
                : 'bg-[linear-gradient(135deg,#EAF5FF_0%,#D8EFFF_100%)]';

  return (
    <div className={`relative h-[84px] w-[112px] shrink-0 overflow-hidden rounded-[14px] ${shellClass}`}>
      {art === 'doctor' && (
        <>
          <div className="absolute left-[58px] top-[12px] h-[36px] w-[28px] rounded-full bg-[#69453A]" />
          <div className="absolute left-[58px] top-[24px] h-[42px] w-[36px] rounded-[16px] bg-[#F5C7A8]" />
          <div className="absolute left-[12px] top-[18px] h-[50px] w-[48px] rounded-[16px] bg-white" />
          <div className="absolute left-[16px] top-[22px] h-[42px] w-[40px] rounded-[16px] bg-[#F2F2F2]" />
          <div className="absolute left-[10px] top-[58px] h-[28px] w-[58px] rounded-[14px] bg-[#D79A63]" />
          <div className="absolute left-[14px] top-[64px] h-[6px] w-[82px] rotate-[8deg] rounded-full bg-white/80" />
        </>
      )}
      {art === 'monitor' && (
        <>
          <div className="absolute left-[54px] top-[14px] h-[44px] w-[44px] rounded-full bg-[#D8C4AA]" />
          <div className="absolute left-[18px] top-[22px] h-[48px] w-[54px] rounded-[16px] bg-[#D85C4B]" />
          <div className="absolute left-[72px] top-[26px] h-[44px] w-[32px] rounded-[12px] bg-[#BFD7E1]" />
          <div className="absolute left-[72px] top-[54px] h-[10px] w-[26px] rounded-full bg-[#87B072]" />
          <div className="absolute left-[20px] top-[34px] h-[6px] w-[46px] rounded-full bg-white" />
        </>
      )}
      {art === 'family' && (
        <>
          <div className="absolute left-[16px] top-[20px] h-[44px] w-[34px] rounded-[16px] bg-[#D9D9D9]" />
          <div className="absolute left-[44px] top-[12px] h-[48px] w-[34px] rounded-[16px] bg-[#E7E7E7]" />
          <div className="absolute left-[70px] top-[18px] h-[50px] w-[34px] rounded-[16px] bg-[#C9A78F]" />
          <div className="absolute left-[14px] top-[62px] h-[22px] w-[94px] rounded-[16px] bg-[#F3F3F1]" />
        </>
      )}
      {art === 'produce' && (
        <>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,#B5E36E_0,transparent_22%),radial-gradient(circle_at_82%_18%,#F6C842_0,transparent_22%),radial-gradient(circle_at_88%_72%,#F04D3D_0,transparent_18%),radial-gradient(circle_at_18%_82%,#7CCD53_0,transparent_20%),radial-gradient(circle_at_54%_14%,#D6382C_0,transparent_16%)]" />
          <div className="absolute inset-x-3 bottom-3 top-3 rounded-[10px] border border-white/50 bg-[linear-gradient(180deg,rgba(118,84,53,0.22)_0%,rgba(111,75,45,0.5)_100%)]" />
        </>
      )}
      {art === 'kitchen' && (
        <>
          <div className="absolute left-[18px] top-[22px] h-[28px] w-[28px] rounded-full bg-[#F0B498]" />
          <div className="absolute left-[66px] top-[18px] h-[30px] w-[30px] rounded-full bg-[#C68A62]" />
          <div className="absolute left-[10px] bottom-[16px] h-[34px] w-[96px] rounded-[16px] bg-[#F9EEDF]" />
          <div className="absolute left-[24px] top-[52px] h-[26px] w-[18px] rounded-[8px] bg-[#F5D9BE]" />
          <div className="absolute left-[76px] top-[50px] h-[30px] w-[20px] rounded-[10px] bg-[#E9C9AB]" />
        </>
      )}
      {art === 'heart' && (
        <>
          <div className="absolute left-[22px] top-[20px] h-[48px] w-[36px] rounded-[16px] bg-[#F8B6C5]" />
          <div className="absolute left-[56px] top-[26px] h-[36px] w-[42px] rounded-[16px] bg-[#8FB6FF]" />
          <div className="absolute left-[16px] bottom-[18px] h-[16px] w-[90px] rounded-full bg-white/55" />
        </>
      )}
      {art === 'sugar' && (
        <>
          <div className="absolute left-[22px] top-[20px] h-[42px] w-[26px] rounded-[14px] bg-[#F36B6B]" />
          <div className="absolute left-[60px] top-[18px] h-[54px] w-[34px] rounded-[14px] bg-[#6FBAFF]" />
          <div className="absolute left-[66px] top-[28px] h-[22px] w-[18px] rounded-[6px] bg-white/85" />
          <div className="absolute left-[22px] bottom-[16px] h-[14px] w-[72px] rounded-full bg-white/55" />
        </>
      )}
    </div>
  );
}

function MiniAdviceCard({
  title,
  note,
  tone,
}: {
  title: string;
  note: string;
  tone: string;
}) {
  return (
    <div className="rounded-[18px] border border-[#E5EFE8] bg-[linear-gradient(180deg,#FCFDFC_0%,#F4F9F6_100%)] p-3">
      <div className={`inline-flex rounded-full px-3 py-1 text-[12px] font-semibold ${tone}`}>{title}</div>
      <div className="mt-3 text-[13px] leading-[1.45] text-[#6E7771]">{note}</div>
    </div>
  );
}

function BpValuePill({ label, value, light }: { label: string; value: string; light?: boolean }) {
  return (
    <div className={`rounded-[12px] px-2 py-3 text-center ${light ? 'bg-white/18 text-white' : 'bg-[#5B86E5] text-white'}`}>
      <div className="text-[20px] font-semibold leading-none">{value}</div>
      <div className={`mt-2 text-[11px] ${light ? 'text-white/80' : 'text-white/90'}`}>{label}</div>
    </div>
  );
}

function BpInputPill({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="rounded-[12px] bg-[#5B86E5] px-2 py-3 text-center text-white">
      <input
        value={value}
        inputMode="numeric"
        onChange={(event) => onChange(event.target.value.replace(/[^\d]/g, '').slice(0, 3))}
        className="w-full bg-transparent text-center text-[20px] font-semibold leading-none outline-none"
      />
      <div className="mt-2 text-[11px] text-white/90">{label}</div>
    </label>
  );
}

function BpGauge({ sys, dia, light }: { sys: number; dia: number; light?: boolean }) {
  const score = Math.min(100, Math.max(0, ((sys + dia) / 2 / 180) * 100));
  const left = `calc(${score}% - 8px)`;

  return (
    <div className="mt-2">
      <div className={`h-[6px] rounded-full ${light ? 'bg-white/20' : 'bg-[#EEF3EF]'}`}>
        <div
          className="h-full rounded-full bg-[linear-gradient(90deg,#4285F4_0%,#3EE35E_45%,#F3B545_74%,#F05C57_100%)]"
          style={{ width: '100%' }}
        />
      </div>
      <div className="relative mt-2 h-4">
        <div
          className={`absolute top-0 h-4 w-4 rounded-full border-[3px] ${light ? 'border-white bg-[#5B86E5]' : 'border-white bg-[#5B86E5]'}`}
          style={{ left }}
        />
      </div>
    </div>
  );
}

function BpDonut({ total }: { total: number }) {
  const value = Math.max(total, 1);
  const circumference = 2 * Math.PI * 26;
  const offset = circumference - Math.min(value / 7, 1) * circumference;

  return (
    <div className="relative h-[86px] w-[86px] shrink-0">
      <svg viewBox="0 0 86 86" className="h-full w-full">
        <circle cx="43" cy="43" r="26" fill="none" stroke="#E6ECE7" strokeWidth="9" />
        <circle
          cx="43"
          cy="43"
          r="26"
          fill="none"
          stroke="#5B86E5"
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform="rotate(-90 43 43)"
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <div className="text-[20px] font-semibold leading-none text-[#171717]">{total}</div>
          <div className="mt-1 text-[11px] text-[#8A938D]">records</div>
        </div>
      </div>
    </div>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: color }} />
      <span>{label}</span>
    </div>
  );
}

function SectionTitle({
  title,
  actionLabel,
  onAction,
}: {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="flex items-center justify-between">
      <div className="text-[16px] font-semibold text-[#183128]">{title}</div>
      {actionLabel ? (
        <button onClick={onAction} className="text-[12px] font-semibold text-[#3E63B8]">
          {actionLabel}
        </button>
      ) : (
        <div />
      )}
    </div>
  );
}

function TrendMiniBar({ label, value, active }: { label: string; value: number; active?: boolean }) {
  return (
    <div className="flex flex-col items-center">
      <div className="flex h-[58px] items-end">
        <div
          className={`w-3 rounded-full ${active ? 'bg-[#5B86E5]' : 'bg-[#DCE4DD]'}`}
          style={{ height: `${Math.max(14, value)}%` }}
        />
      </div>
      <div className="mt-2 text-[11px] text-[#97A09A]">{label}</div>
    </div>
  );
}

function DateWheelColumn({
  values,
  selectedIndex,
  onSelect,
}: {
  values: string[];
  selectedIndex: number;
  onSelect: (index: number) => void;
}) {
  const stepSelection = (delta: number) => {
    const next = Math.max(0, Math.min(values.length - 1, selectedIndex + delta));
    onSelect(next);
  };

  const rowHeight = 48;
  const centerOffset = 51;

  return (
    <div
      className="relative h-[150px] overflow-hidden"
      onWheel={(event) => {
        event.preventDefault();
        stepSelection(event.deltaY > 0 ? 1 : -1);
      }}
    >
      <div
        className="absolute left-0 right-0 top-0 transition-transform duration-200 ease-out"
        style={{ transform: `translateY(${centerOffset - selectedIndex * rowHeight}px)` }}
      >
        {values.map((value, index) => {
          const active = index === selectedIndex;
          return (
            <button
              key={`${value}-${index}`}
              onClick={() => onSelect(index)}
              className={`mb-0 flex h-[48px] w-full items-center justify-center ${active ? 'text-[#171717]' : 'text-[#C1C1C1]'}`}
            >
              <span className={`text-[14px] ${active ? 'font-semibold' : 'font-medium'}`}>{value}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ArticleCard({ title }: { title: string }) {
  return (
    <div className="rounded-[18px] border border-[#E5EFE8] bg-[linear-gradient(180deg,#FCFDFC_0%,#F4F9F6_100%)] p-3">
      <div className="flex items-center gap-3">
        <div className="grid h-[54px] w-[54px] shrink-0 place-items-center rounded-[14px] bg-[#FFF4E8] text-[#5B86E5]">
          <BookOpenText className="h-6 w-6" />
        </div>
        <div className="flex-1 text-[14px] leading-[1.45] text-[#183128]">{title}</div>
      </div>
    </div>
  );
}

function InfoHeroArt({ compact }: { compact?: boolean }) {
  return (
    <div className={`relative shrink-0 ${compact ? 'h-[104px] w-[104px]' : 'h-[118px] w-[118px]'}`}>
      <div className="absolute bottom-0 left-1/2 h-[18px] w-[74px] -translate-x-1/2 rounded-full bg-[#D6EEDF]" />
      <div className="absolute left-[28px] top-[8px] h-[36px] w-[36px] rounded-full bg-[#FFD6B3]" />
      <div className="absolute left-[24px] top-[38px] h-[54px] w-[48px] rounded-[18px_18px_16px_16px] bg-white" />
      <div className="absolute left-[42px] top-[26px] h-[16px] w-[28px] rounded-full bg-[#F18B51]" />
      <div className="absolute left-[18px] top-[46px] h-[14px] w-[18px] rounded-full bg-[#FFD6B3]" />
      <div className="absolute right-[16px] top-[44px] h-[14px] w-[20px] rounded-full bg-[#FFD6B3]" />
      <div className="absolute left-[44px] top-[56px] h-[28px] w-[12px] rounded-full bg-[#8CC3FF]" />
      <div className="absolute left-[37px] top-[50px] h-[36px] w-[28px] rounded-[14px] border-[4px] border-[#8CC3FF] bg-transparent" />
      <div className="absolute left-[29px] top-[91px] h-[18px] w-[12px] rotate-[22deg] rounded-full bg-[#FFD6B3]" />
      <div className="absolute left-[56px] top-[89px] h-[18px] w-[12px] -rotate-[18deg] rounded-full bg-[#FFD6B3]" />
    </div>
  );
}

function WaterBottleArt({ fillPercent }: { fillPercent: number }) {
  const height = Math.max(12, Math.min(92, (fillPercent / 100) * 92));

  return (
    <div className="relative h-[132px] w-[92px] shrink-0">
      <div className="absolute left-[30px] top-0 h-4 w-8 rounded-t-[10px] border-[4px] border-[#7BD7EA] border-b-0 bg-white" />
      <div className="absolute bottom-0 left-0 h-[116px] w-[92px] overflow-hidden rounded-[16px] border-[4px] border-[#7BD7EA] bg-[#F0FBFE]">
        <div
          className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,#AEEBF7_0%,#49C5E1_100%)]"
          style={{ height }}
        >
          <div className="absolute inset-x-0 top-0 h-4 rounded-t-[999px] bg-white/25" />
        </div>
      </div>
    </div>
  );
}

function WeightGauge({ bmi, light }: { bmi: number; light?: boolean }) {
  const percent = Math.max(0, Math.min(100, (bmi / 40) * 100));

  return (
    <div>
      <div className={`h-[10px] rounded-full ${light ? 'bg-white/20' : 'bg-[#EEEBDD]'}`}>
        <div className="h-full rounded-full bg-[linear-gradient(90deg,#6FB0FF_0%,#5B86E5_35%,#FFB84D_66%,#F15F52_100%)]" />
      </div>
      <div className="relative mt-2 h-4">
        <div
          className={`absolute top-0 h-4 w-4 rounded-full border-[3px] ${light ? 'border-white bg-[#D3A12B]' : 'border-white bg-[#D3A12B]'}`}
          style={{ left: `calc(${percent}% - 8px)` }}
        />
      </div>
      <div className={`mt-2 flex justify-between text-[12px] ${light ? 'text-white/80' : 'text-[#9A9683]'}`}>
        <span>Low</span>
        <span>Normal</span>
        <span>High</span>
      </div>
    </div>
  );
}

function bloodPressureSummary(sys: number, dia: number) {
  if (sys === 0 && dia === 0) {
    return 'No data yet';
  }

  if (sys < 90 || dia < 60) {
    return 'Hypotension';
  }

  if (sys < 120 && dia < 80) {
    return 'Normal';
  }

  if (sys < 130 && dia < 80) {
    return 'Elevated';
  }

  if (sys < 140 || dia < 90) {
    return 'Hypertension Stage 1';
  }

  return 'Hypertension Stage 2';
}

function SugarGauge({
  value,
  type,
  light,
}: {
  value: number;
  type: BloodSugarType;
  light?: boolean;
}) {
  const max = type === 'After meal' ? 16 : 12;
  const percent = Math.max(0, Math.min(100, (value / max) * 100));

  return (
    <div className="mt-3">
      <div className={`h-[10px] rounded-full ${light ? 'bg-white/20' : 'bg-[#F6E5DE]'}`}>
        <div
          className="h-full rounded-full bg-[linear-gradient(90deg,#6FB0FF_0%,#5B86E5_42%,#FFB84D_70%,#F15F52_100%)]"
          style={{ width: `${percent}%` }}
        />
      </div>
      <div className={`mt-2 flex justify-between text-[12px] ${light ? 'text-white/80' : 'text-[#A19892]'}`}>
        <span>Low</span>
        <span>Normal</span>
        <span>High</span>
      </div>
    </div>
  );
}

function SugarStatPill({
  label,
  count,
  color,
}: {
  label: string;
  count: number;
  color: string;
}) {
  return (
    <div className="rounded-[14px] bg-[#F7FBF8] px-2 py-3 text-center">
      <div className="mx-auto h-2.5 w-2.5 rounded-full" style={{ backgroundColor: color }} />
      <div className="mt-2 text-[18px] font-semibold leading-none text-[#171717]">{count}</div>
      <div className="mt-1 text-[11px] text-[#9A918C]">{label}</div>
    </div>
  );
}

function SugarReadingCard({
  record,
  onClick,
}: {
  record: BloodSugarRecord;
  onClick: () => void;
}) {
  return (
    <button onClick={onClick} className="flex w-full items-center gap-3 rounded-[18px] border border-[#E4EFE8] bg-[linear-gradient(180deg,#FBFDFC_0%,#F3F8F5_100%)] p-3 text-left">
      <div className="grid h-12 w-12 place-items-center rounded-[12px] bg-[#EAF2FF] text-[18px] font-bold text-[#5B86E5]">
        {record.unit.toFixed(1)}
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-[14px] font-semibold text-[#183128]">{record.state}</div>
        <div className="mt-1 text-[12px] text-[#998F89]">
          {record.type} · {record.time}
        </div>
      </div>
      <ChevronRight className="h-5 w-5 text-[#B2A7A0]" />
    </button>
  );
}

function bloodSugarState(value: number, type: BloodSugarType) {
  if (type === 'After meal') {
    if (value < 4.0) {
      return 'Low';
    }
    if (value < 7.8) {
      return 'Normal';
    }
    if (value < 11.1) {
      return 'Pre-diabetes';
    }
    return 'Diabetes';
  }

  if (value < 3.9) {
    return 'Low';
  }
  if (value < 5.6) {
    return 'Normal';
  }
  if (value < 7.0) {
    return 'Pre-diabetes';
  }
  return 'Diabetes';
}

function countSugarState(records: BloodSugarRecord[], state: string) {
  return records.filter((record) => record.state === state).length;
}

function shiftClockTime(time: string, direction: 1 | -1) {
  const [hoursText, minutesText] = time.split(':');
  const hours = Number(hoursText);
  const minutes = Number(minutesText);
  const totalMinutes = (((hours * 60 + minutes + direction * 30) % (24 * 60)) + 24 * 60) % (24 * 60);
  const nextHours = String(Math.floor(totalMinutes / 60)).padStart(2, '0');
  const nextMinutes = String(totalMinutes % 60).padStart(2, '0');
  return `${nextHours}:${nextMinutes}`;
}

const reminderTypeOptions: ReminderType[] = ['Blood Pressure', 'Blood Sugar', 'Weight & BMI', 'Hydrate'];

function reminderTypeAccent(type: ReminderType) {
  if (type === 'Blood Pressure') {
    return { badgeClass: 'bg-[#E8F1FF] text-[#4A7ECA]' };
  }
  if (type === 'Blood Sugar') {
    return { badgeClass: 'bg-[#EAF2FF] text-[#5B86E5]' };
  }
  if (type === 'Weight & BMI') {
    return { badgeClass: 'bg-[#F8F2D9] text-[#B78A18]' };
  }
  if (type === 'Heart Rate') {
    return { badgeClass: 'bg-[#FFECEE] text-[#F15F52]' };
  }
  return { badgeClass: 'bg-[#EAFBFE] text-[#179DC0]' };
}

function getReminderNoteOptions(type: ReminderType) {
  if (type === 'Blood Pressure') {
    return ['Default', 'After Meal', 'Right', 'After Medication', 'Sitting', 'Period', 'Left', 'After Waling', 'Lying'];
  }
  if (type === 'Blood Sugar') {
    return ['Default', 'After breakfast', 'Before breakfast', 'After lunch', 'Before lunch', 'After dinner', 'Morning', 'At noon', 'Evening', 'At night'];
  }
  if (type === 'Heart Rate') {
    return ['Default', 'Morning', 'At noon', 'Evening', 'At night', 'After walking', 'Before sleep'];
  }
  if (type === 'Weight & BMI') {
    return ['Default', 'After breakfast', 'Before breakfast', 'After lunch', 'Before lunch', 'After dinner', 'Morning', 'At noon', 'Evening', 'At night'];
  }
  return ['Default', 'Morning', 'At noon', 'Evening', 'At night'];
}

function getReminderDateOptions(dateLabel: string) {
  const base = new Date(dateLabel);
  if (Number.isNaN(base.getTime())) {
    return [dateLabel];
  }
  return [-1, 0, 1].map((offset) => {
    const next = new Date(base);
    next.setDate(base.getDate() + offset);
    return next.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  });
}

function getReminderHourOptions(time: string) {
  const [hoursText] = time.split(':');
  const hour = Number(hoursText);
  return [-1, 0, 1].map((offset) => String((hour + offset + 24) % 24).padStart(2, '0'));
}

function getReminderMinuteOptions(time: string) {
  const [, minutesText] = time.split(':');
  const minute = Number(minutesText);
  return [-1, 0, 1].map((offset) => String((minute + offset + 60) % 60).padStart(2, '0'));
}

function weightBmiStatus(bmi: number) {
  if (!bmi || bmi <= 0) {
    return 'No data';
  }
  if (bmi < 18.5) {
    return 'Underweight';
  }
  if (bmi < 25) {
    return 'Normal';
  }
  if (bmi < 30) {
    return 'Overweight';
  }
  return 'Obese';
}

function getTrackerBloodPressureSummary(
  records: BloodPressureRecord[],
  mode: 'Latest' | 'Average' | '24h Average' | 'Max',
) {
  if (!records.length) {
    return { sys: 77, dia: 77, pulse: 77, status: 'Normal' };
  }

  if (mode === 'Latest') {
    const latest = records[0];
    return {
      sys: latest.sys,
      dia: latest.dia,
      pulse: latest.pulse,
      status: bloodPressureSummary(latest.sys, latest.dia),
    };
  }

  const source = mode === '24h Average' ? records.slice(0, Math.min(2, records.length)) : records;

  if (mode === 'Max') {
    const sys = Math.max(...source.map((item) => item.sys));
    const dia = Math.max(...source.map((item) => item.dia));
    const pulse = Math.max(...source.map((item) => item.pulse));
    return { sys, dia, pulse, status: bloodPressureSummary(sys, dia) };
  }

  const sys = Math.round(source.reduce((sum, item) => sum + item.sys, 0) / source.length);
  const dia = Math.round(source.reduce((sum, item) => sum + item.dia, 0) / source.length);
  const pulse = Math.round(source.reduce((sum, item) => sum + item.pulse, 0) / source.length);
  return { sys, dia, pulse, status: bloodPressureSummary(sys, dia) };
}

function getTrackerBloodSugarSummary(
  records: BloodSugarRecord[],
  mode: 'Latest' | 'Average' | '24h Average' | 'Max',
) {
  if (!records.length) {
    return { unit: 4.4, state: 'Normal' };
  }

  if (mode === 'Latest') {
    const latest = records[0];
    return { unit: latest.unit, state: latest.state };
  }

  const source = mode === '24h Average' ? records.slice(0, Math.min(2, records.length)) : records;

  if (mode === 'Max') {
    const unit = Math.max(...source.map((item) => item.unit));
    return { unit, state: bloodSugarState(unit, source[0]?.type ?? 'Fasting') };
  }

  const unit = Number((source.reduce((sum, item) => sum + item.unit, 0) / source.length).toFixed(1));
  return { unit, state: bloodSugarState(unit, source[0]?.type ?? 'Fasting') };
}

function getTrackerWeightSummary(
  records: WeightRecord[],
  mode: 'Latest' | 'Average' | '24h Average' | 'Max',
) {
  if (!records.length) {
    return { weight: 100, bmi: 22.2, status: 'Normal' };
  }

  if (mode === 'Latest') {
    const latest = records[0];
    return { weight: latest.weight, bmi: latest.bmi, status: latest.status };
  }

  const source = mode === '24h Average' ? records.slice(0, Math.min(2, records.length)) : records;

  if (mode === 'Max') {
    const weight = Math.max(...source.map((item) => item.weight));
    const bmi = Math.max(...source.map((item) => item.bmi));
    return { weight, bmi, status: weightBmiStatus(bmi) };
  }

  const weight = Number((source.reduce((sum, item) => sum + item.weight, 0) / source.length).toFixed(1));
  const bmi = Number((source.reduce((sum, item) => sum + item.bmi, 0) / source.length).toFixed(1));
  return { weight, bmi, status: weightBmiStatus(bmi) };
}

function formatWeightRecordTimestamp(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return 'Dec 11,2024 06:54';
  }

  const month = date.toLocaleString('en-US', { month: 'short' });
  return `${month} ${date.getDate()},${date.getFullYear()} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
}

function buildWeightDateOptions(value: string) {
  const base = new Date(value);
  const safeBase = Number.isNaN(base.getTime()) ? new Date('2024-12-11T06:54:00') : base;

  return [-1, 0, 1].map((offset) => {
    const next = new Date(safeBase);
    next.setFullYear(safeBase.getFullYear() + offset);
    return {
      value: next.toISOString().slice(0, 16),
      year: String(next.getFullYear()),
      month: next.toLocaleString('en-US', { month: 'short' }).replace('.', ''),
      day: String(next.getDate()).padStart(2, '0'),
      hour: String(next.getHours()).padStart(2, '0'),
      minute: String(next.getMinutes()).padStart(2, '0'),
    };
  });
}

function clampBloodPressureWheel(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function formatBloodPressureRecordTimestamp(value: Date) {
  const safeDate = Number.isNaN(value.getTime()) ? new Date('2024-12-11T06:54:00') : value;
  const month = safeDate.toLocaleString('en-US', { month: 'short' });
  return `${month} ${safeDate.getDate()},${safeDate.getFullYear()} ${String(safeDate.getHours()).padStart(2, '0')}:${String(safeDate.getMinutes()).padStart(2, '0')}`;
}

function shiftBloodPressureRecordDate(value: Date, offsetDays: number) {
  const next = new Date(value);
  next.setDate(next.getDate() + offsetDays);
  return next;
}

function buildBloodPressureDateRows(value: Date) {
  return [-1, 0, 1].map((offset) => {
    const next = shiftBloodPressureRecordDate(value, offset);
    return {
      date: next,
      year: String(next.getFullYear()),
      month: next.toLocaleString('en-US', { month: 'short' }).replace('Dec', 'Des').replace('.', ''),
      day: String(next.getDate()).padStart(2, '0'),
      hour: String(next.getHours()).padStart(2, '0'),
      minute: String(next.getMinutes()).padStart(2, '0'),
    };
  });
}

function getBloodPressureOverviewSummary(
  records: BloodPressureRecord[],
  mode: '24h Average' | 'Latest' | 'Min' | 'Max' | 'Average',
) {
  if (!records.length) {
    return { sys: 77, dia: 77, pulse: 77, note: 'Normal' };
  }

  if (mode === 'Latest') {
    const latest = records[0]!;
    return latest;
  }

  const source = mode === '24h Average' ? records.slice(0, Math.min(2, records.length)) : records;

  if (mode === 'Min') {
    const sys = Math.min(...source.map((item) => item.sys));
    const dia = Math.min(...source.map((item) => item.dia));
    const pulse = Math.min(...source.map((item) => item.pulse));
    return { id: source[0]!.id, sys, dia, pulse, time: source[0]!.time, note: bloodPressureSummary(sys, dia) };
  }

  if (mode === 'Max') {
    const sys = Math.max(...source.map((item) => item.sys));
    const dia = Math.max(...source.map((item) => item.dia));
    const pulse = Math.max(...source.map((item) => item.pulse));
    return { id: source[0]!.id, sys, dia, pulse, time: source[0]!.time, note: bloodPressureSummary(sys, dia) };
  }

  const sys = Math.round(source.reduce((sum, item) => sum + item.sys, 0) / source.length);
  const dia = Math.round(source.reduce((sum, item) => sum + item.dia, 0) / source.length);
  const pulse = Math.round(source.reduce((sum, item) => sum + item.pulse, 0) / source.length);
  return { id: source[0]!.id, sys, dia, pulse, time: source[0]!.time, note: bloodPressureSummary(sys, dia) };
}

function bloodPressureGuide(sys: number, dia: number) {
  if (sys < 90 || dia < 60) {
    return { segmentIndex: 0, description: 'SYS < 90 or DIA < 60' };
  }

  if (sys < 120 && dia < 80) {
    return { segmentIndex: 1, description: 'SYS < 120 and DIA < 80' };
  }

  if (sys < 130 && dia < 80) {
    return { segmentIndex: 2, description: 'SYS 120-129 and DIA < 80' };
  }

  if (sys < 140 || dia < 90) {
    return { segmentIndex: 3, description: 'SYS 130-139 or DIA 80-89' };
  }

  if (sys < 180 || dia < 120) {
    return { segmentIndex: 4, description: 'SYS 140-179 or DIA 90-119' };
  }

  return { segmentIndex: 5, description: 'SYS �?180 or DIA �?120' };
}

function infoCategoryAccent(category: InfoArticle['category']) {
  if (category === 'Blood Pressure') {
    return {
      chipClass: 'bg-[#EAF4FF] text-[#4A7ECA]',
      iconBoxClass: 'bg-[#EAF4FF] text-[#4A7ECA]',
      heroClass: 'bg-[linear-gradient(135deg,#64A8F8_0%,#4A7ECA_100%)]',
    };
  }

  if (category === 'Blood Sugar') {
    return {
      chipClass: 'bg-[#EBF9FA] text-[#4FAFB0]',
      iconBoxClass: 'bg-[#EBF9FA] text-[#4FAFB0]',
      heroClass: 'bg-[linear-gradient(135deg,#9DE4E3_0%,#7CCFD0_100%)]',
    };
  }

  if (category === 'Heart') {
    return {
      chipClass: 'bg-[#F2EEFF] text-[#7D63D8]',
      iconBoxClass: 'bg-[#F2EEFF] text-[#7D63D8]',
      heroClass: 'bg-[linear-gradient(135deg,#8D7BFF_0%,#6D63D8_100%)]',
    };
  }

  return {
    chipClass: 'bg-[#FFF7E8] text-[#C88A1A]',
    iconBoxClass: 'bg-[#FFF7E8] text-[#C88A1A]',
    heroClass: 'bg-[linear-gradient(135deg,#F8C766_0%,#D99D2F_100%)]',
  };
}

function infoArticleBody(article: InfoArticle) {
  return article.sections;
}

function Overlay({ children, onClose }: { children: ReactNode; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[110] flex items-end justify-center bg-[rgba(17,24,20,0.34)] backdrop-blur-[12px]"
    >
      <div onClick={(event) => event.stopPropagation()}>{children}</div>
    </motion.div>
  );
}

function SheetCard({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 20, opacity: 0 }}
      className="sheet-surface w-full max-w-[360px] rounded-t-[34px] p-6"
    >
      <div className="mx-auto mb-5 h-1.5 w-14 rounded-full bg-[#C9D8CF]" />
      <div className="mb-5 flex items-center justify-between">
        <h3 className="headline-display text-[28px] font-extrabold text-[#183128]">{title}</h3>
        <button onClick={onClose} className="grid h-10 w-10 place-items-center rounded-full bg-[#EEF5F0] text-[#5D7468]">
          <ChevronRight className="h-5 w-5 rotate-180" />
        </button>
      </div>
      {children}
    </motion.div>
  );
}

function sheetTitle(sheet: Exclude<Sheet, null>) {
  switch (sheet) {
    case 'recent':
      return 'Recent records';
    case 'pressure':
      return 'Blood Pressure';
    case 'sugar':
      return 'Blood Sugar';
    case 'weight':
      return 'Weight & BMI';
    case 'hydrate':
      return 'Hydrate';
    case 'steps':
      return 'Step Count';
  }
}

function sheetContent(sheet: Exclude<Sheet, null>) {
  if (sheet === 'recent') {
    return (
      <div className="rounded-[16px] bg-[#F5F6F7] p-5">
        <div className="flex items-center gap-4">
          <div className="rounded-[16px] bg-white px-5 py-4 shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
            <div className="text-[28px] font-extrabold leading-none tracking-[-0.06em]">124 / 82</div>
            <div className="mt-2 text-[14px] text-[#7A7A7A]">Pulse 76 BPM</div>
          </div>
          <div>
            <div className="text-[18px] font-bold text-[#202020]">Latest record</div>
            <div className="mt-2 text-[15px] text-[#666]">April 27, 2026 17:18</div>
          </div>
        </div>
      </div>
    );
  }

  const bodyMap: Record<Exclude<Sheet, 'recent' | null>, string> = {
    pressure: 'This entry opens the blood-pressure recording flow.',
    sugar: 'This entry opens the blood-sugar recording flow.',
    weight: 'This entry opens the weight and BMI module.',
    hydrate: 'This entry opens the daily hydration module.',
    steps: 'This entry opens the step-count module.',
  };

  return <div className="rounded-[16px] bg-[#F5F6F7] p-5 text-[16px] leading-relaxed text-[#555]">{bodyMap[sheet as Exclude<Sheet, 'recent' | null>]}</div>;
}

function StatusBar({ light }: { light?: boolean }) {
  const dotClass = light ? 'bg-white/90' : 'bg-[#191622]';
  const ringClass = light ? 'border-white/90' : 'border-[#4E4859]';
  const textClass = light ? 'text-white/90' : 'text-[#1F1A28]';
  const batteryClass = light ? 'border-white/90' : 'border-[#1F1A28]';
  const batteryFill = light ? 'bg-white/90' : 'bg-[#1F1A28]';

  return (
    <div className={`flex items-center justify-between ${textClass}`}>
      <div className="flex items-center gap-2">
        <div className={`h-4 w-4 rounded-full ${dotClass}`} />
        <div className={`h-4 w-4 rounded-full ${dotClass}`} />
        <div className={`h-4 w-4 rounded-full border ${ringClass} bg-transparent`} />
        <div className={`h-4 w-4 rounded-full border ${ringClass} bg-transparent`} />
      </div>
      <div className="text-[22px] font-semibold">5:18</div>
      <div className={`relative h-7 w-14 rounded-full border-[2px] ${batteryClass}`}>
        <div className={`absolute right-1 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full ${batteryFill}`} />
      </div>
    </div>
  );
}

function PhoneGuideIllustration() {
  return (
    <div className="relative h-[186px] w-[324px]">
      <div className="absolute left-0 top-[86px] h-px w-[92px] bg-[#FF6A6A]" />
      <div className="absolute right-0 top-[86px] h-px w-[92px] bg-[#FF6A6A]" />
      <div className="absolute left-[58px] top-[73px] text-[#FF6A6A]">
        <MiniPulse />
      </div>
      <div className="absolute right-[58px] top-[73px] text-[#FF6A6A]">
        <MiniPulse />
      </div>

      <div className="absolute left-1/2 top-[18px] h-[154px] w-[92px] -translate-x-1/2 rounded-[14px] border border-[#6F859F] bg-[linear-gradient(180deg,#A9C4E1_0%,#8DA8C7_100%)] shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
        <div className="absolute left-2 top-2 h-5 w-5 rounded-full bg-[#2B313C] shadow-[inset_0_0_0_2px_rgba(255,255,255,0.2)]" />
        <div className="absolute left-7 top-2 h-5 w-5 rounded-full bg-[#E8EDF4]" />
        <div className="absolute left-2 top-7 h-5 w-5 rounded-full bg-[#2B313C] shadow-[inset_0_0_0_2px_rgba(255,255,255,0.2)]" />
        <div className="absolute left-7 top-7 h-5 w-5 rounded-full bg-[#4A5568]" />
      </div>

      <div className="absolute left-1/2 top-[52px] h-[84px] w-[60px] -translate-x-[7px]">
        <FingerHand />
      </div>
    </div>
  );
}

function FingerHand() {
  return (
    <svg viewBox="0 0 60 84" className="h-full w-full" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="handSkin" x1="20" y1="0" x2="48" y2="62" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F6C7AF" />
          <stop offset="1" stopColor="#D89A84" />
        </linearGradient>
        <linearGradient id="handSleeve" x1="8" y1="40" x2="42" y2="84" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4F93FF" />
          <stop offset="1" stopColor="#235DD0" />
        </linearGradient>
      </defs>
      <path d="M14 48c4-7.3 8.9-11 14.5-11 5.3 0 8.7 3.2 10.8 8.5l4.3 11.6c1.4 3.7-0.4 7.9-4 9.4-2 0.8-4.2 0.7-6.1-0.2l-12.2-5.7c-3.3-1.5-5.8-4.3-7-7.8L14 48Z" fill="url(#handSkin)" />
      <path d="M20 17c0-4.4 3.6-8 8-8s8 3.6 8 8v27H20V17Z" fill="url(#handSkin)" />
      <path d="M10 55 34 45l18 27-24 10L10 55Z" fill="url(#handSleeve)" />
      <path d="M25 14c0-2.2 1.8-4 4-4s4 1.8 4 4v29h-8V14Z" fill="#F8D7C5" />
    </svg>
  );
}

function MiniPulse() {
  return (
    <svg width="34" height="24" viewBox="0 0 34 24" fill="none" aria-hidden="true">
      <path d="M0 12H8L10 3L14 18L18 12H22L24 6L28 12H34" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function HeartCardArt() {
  return (
    <svg width="96" height="96" viewBox="0 0 96 96" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="heartGlow" cx="0" cy="0" r="1" gradientTransform="translate(68 22) rotate(126.692) scale(56.4056)">
          <stop stopColor="#FFD4D1" />
          <stop offset="1" stopColor="#F25167" />
        </radialGradient>
      </defs>
      <path
        d="M48.3 81.6c-19.9-11.8-31.5-22.6-31.5-38.7 0-10.2 8.2-18.4 18.4-18.4 5.9 0 11.2 2.9 14.5 7.4 3.4-4.5 8.7-7.4 14.6-7.4 10.1 0 18.4 8.2 18.4 18.4 0 16.1-11.7 26.8-31.6 38.7-0.9 0.5-2 0.5-2.8 0Z"
        fill="url(#heartGlow)"
      />
      <path d="M16 48h15l5.3-5.7 6.4 13.1 7-23.2 5.7 15.8h9.1l4.4-6.1H80" stroke="white" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PressureCardArt() {
  return (
    <svg width="96" height="96" viewBox="0 0 96 96" fill="none" aria-hidden="true">
      <rect x="19" y="25" width="37" height="46" rx="10" fill="#2DB1F0" />
      <rect x="25" y="31" width="25" height="24" rx="4" fill="#262B34" />
      <rect x="31" y="36" width="13" height="12" rx="1.5" fill="#F5F9FF" />
      <path d="M61 34c7.5 0 14 6 14 13.5v13.2c0 4.6-3.7 8.3-8.3 8.3H63" stroke="#D7DCE6" strokeWidth="6" strokeLinecap="round" />
      <path d="M19 46H9.5C7 46 5 44 5 41.5V33" stroke="#E5E8F0" strokeWidth="6" strokeLinecap="round" />
      <rect x="58" y="42" width="26" height="30" rx="8" fill="#20232B" />
      <rect x="28" y="61" width="7" height="6" rx="2" fill="#F7F5DF" />
      <rect x="39" y="61" width="7" height="6" rx="2" fill="#FFC73C" />
      <rect x="50" y="61" width="7" height="6" rx="2" fill="#F7F5DF" />
      <circle cx="36" cy="74" r="3" fill="#F15246" />
      <circle cx="49" cy="74" r="3" fill="#F15246" />
    </svg>
  );
}

function SugarCardArt() {
  return (
    <svg width="96" height="96" viewBox="0 0 96 96" fill="none" aria-hidden="true">
      <path d="M25 15c8.5 15 13.8 24.4 13.8 35.1 0 9.9-6.2 16.9-15.3 16.9S8.3 60 8.3 50.1C8.3 39.4 16.2 28.5 25 15Z" fill="#F45E67" />
      <rect x="61" y="11" width="4.5" height="18" rx="2.25" fill="#DCEEFF" />
      <rect x="46" y="28" width="36" height="44" rx="12" fill="url(#meterBlue)" />
      <rect x="54" y="36" width="20" height="18" rx="3" fill="#F9FBFF" />
      <rect x="53" y="60" width="8" height="6" rx="2.5" fill="#EF648B" />
      <rect x="65" y="60" width="8" height="6" rx="2.5" fill="#EF648B" />
      <rect x="35" y="61" width="10" height="10" rx="2" fill="#E8EDF4" />
      <rect x="27" y="70" width="12" height="12" rx="2" fill="#E8EDF4" />
      <defs>
        <linearGradient id="meterBlue" x1="46" y1="28" x2="82" y2="72" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7BC1FF" />
          <stop offset="1" stopColor="#2A78E2" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function BmiArt() {
  return (
    <svg width="96" height="96" viewBox="0 0 96 96" fill="none" aria-hidden="true">
      <circle cx="48" cy="48" r="48" fill="#F8F8F8" />
      <path d="M48 18a30 30 0 0 1 27 17H21A30 30 0 0 1 48 18Z" fill="#FFC900" />
      <path d="M21 35h12v18H18a30 30 0 0 1 3-18Z" fill="#3BB1FF" />
      <path d="M33 35h15v18H33V35Z" fill="#90D400" />
      <path d="M48 35h15v18H48V35Z" fill="#FFAD12" />
      <path d="M63 35h12a30 30 0 0 1 3 18H63V35Z" fill="#FF5A2C" />
      <circle cx="48" cy="53" r="17" fill="#F9F9F9" stroke="#D8D8D8" strokeWidth="3" />
      <circle cx="48" cy="53" r="8" fill="#2E3137" />
      <path d="M48 53L68 48" stroke="#2E3137" strokeWidth="4" strokeLinecap="round" />
      <text x="48" y="82" textAnchor="middle" fill="#272727" fontSize="13" fontWeight="700">
        BMI
      </text>
    </svg>
  );
}

function HydrateArt() {
  return (
    <svg width="96" height="96" viewBox="0 0 96 96" fill="none" aria-hidden="true">
      <circle cx="48" cy="48" r="48" fill="#DDF7FB" />
      <path d="M59 19c6 0 10 4 10 9 0 6-4 11-10 11s-10-5-10-11c0-5 4-9 10-9Z" fill="#79D7E8" />
      <path d="M36 24.5 59 18l10 56c0.7 3.9-2.3 7.5-6.3 7.5H43.9c-3.2 0-5.8-2.3-6.2-5.4L31 32.3c-0.7-4.1 1.9-7.9 5-7.8Z" fill="url(#cupBlue)" />
      <path d="M41 32.5h22" stroke="#EAFDFF" strokeWidth="4" strokeLinecap="round" />
      <path d="M38 42.5h26" stroke="#B3F3FF" strokeWidth="4" strokeLinecap="round" />
      <defs>
        <linearGradient id="cupBlue" x1="28" y1="19" x2="72" y2="82" gradientUnits="userSpaceOnUse">
          <stop stopColor="#BDF4FF" />
          <stop offset="1" stopColor="#3FB7D6" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function StepsArt() {
  return (
    <svg width="96" height="96" viewBox="0 0 96 96" fill="none" aria-hidden="true">
      <circle cx="48" cy="48" r="48" fill="#F8F0DB" />
      <path d="M26 62c0-6.5 5.3-11.8 11.8-11.8h10.1c5.1 0 9.5 3.2 11.2 8l3.5 9.8H34.5A8.5 8.5 0 0 1 26 62Z" fill="#B36E26" />
      <path d="M31 61.5V40.2c0-4 3.2-7.2 7.2-7.2h7.1c3.2 0 6.2 1.7 7.8 4.5l6.5 11.2H44.8c-3.8 0-7.5 1.2-10.6 3.5L31 61.5Z" fill="#DA9A45" />
      <path d="M50 58c0-6.5 5.3-11.8 11.8-11.8H72c5.1 0 9.5 3.2 11.2 8l3.5 9.8H58.5A8.5 8.5 0 0 1 50 58Z" fill="#A85D1F" />
      <path d="M55 57.5V36.2c0-4 3.2-7.2 7.2-7.2h7.1c3.2 0 6.2 1.7 7.8 4.5l6.5 11.2H68.8c-3.8 0-7.5 1.2-10.6 3.5L55 57.5Z" fill="#E1A04C" />
      <path d="M42 53h9" stroke="#FFF7D5" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M66 49h9" stroke="#FFF7D5" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

export default App;











