export const STORAGE_KEY = '30day-life-planner-v1';
export const SEMESTER_START_DATE = '2026-12-11';

export const PROFILE_STATS = [
  { value: '64 kg', label: 'Current weight' },
  { value: '160 cm', label: 'Height' },
  { value: '20', label: 'Age · DOB 01 Jun 2006' },
];

const PRE_SEMESTER_STUDY_CATEGORY = {
  id: 'study',
  title: 'Skill & preparation focus',
  subtitle: 'Before 11 Dec: build coding, project and aptitude habits until semester study starts.',
  badge: 'Semester starts 11 Dec',
  artBg: '#e9edff',
  tasks: [
    { key: 'base-0', title: 'Core coding / Java + DSA practice', time: '7:45–9:30 AM' },
    { key: 'base-1', title: 'Problem solving & concept notes', time: '9:45–11:30 AM' },
    { key: 'base-2', title: 'Project building / portfolio work', time: '11:45 AM–12:30 PM and 2:00–3:30 PM' },
    { key: 'base-3', title: 'Aptitude & interview fundamentals', time: '3:45–4:30 PM' },
    { key: 'base-4', title: 'Evening review & 11 Dec syllabus setup', time: '6:45–7:45 PM' },
  ],
};

const SEMESTER_STUDY_CATEGORY = {
  id: 'study',
  title: 'Semester study',
  subtitle: 'Exam first: prepare subjects, practise answers and revise.',
  badge: 'Active from 11 Dec',
  artBg: '#e9edff',
  tasks: [
    { key: 'base-0', title: 'Study semester subject 1', time: '7:45–9:30 AM' },
    { key: 'base-1', title: 'Practise important questions', time: '9:45–11:30 AM' },
    { key: 'base-2', title: 'Study semester subject 2', time: '11:45 AM–12:30 PM and 2:00–3:30 PM' },
    { key: 'base-3', title: 'Previous-year questions', time: '3:45–4:30 PM' },
    { key: 'base-4', title: 'Evening revision / recall', time: '6:45–7:45 PM' },
  ],
};

const SHARED_CATEGORIES = [
  {
    id: 'placement',
    title: 'Placement preparation',
    subtitle: 'Keep a small daily habit during exams; expand after exams.',
    artBg: '#e5f7f1',
    tasks: [
      { key: 'base-5', title: 'ML or Core CS topic', time: '5:00–5:30 PM · light during exams' },
      { key: 'base-6', title: 'After exams: Java + DSA practice', time: 'Add a 60-minute study block' },
      { key: 'base-7', title: 'After exams: aptitude / interview revision', time: 'Add a 30-minute study block' },
    ],
  },
  {
    id: 'health',
    title: 'Health & fitness',
    subtitle: 'Build consistency, move comfortably and recover well.',
    artBg: '#fff0e2',
    tasks: [
      { key: 'base-8', title: 'Warm-up, gentle mobility and suitable exercise', time: '6:00–6:45 AM · adjust intensity as needed' },
      { key: 'base-9', title: 'Eat balanced meals with protein and vegetables' },
      { key: 'base-10', title: 'Eat fruit / nourishing snack' },
      { key: 'base-11', title: 'Drink water regularly' },
      { key: 'base-12', title: 'Wind down and aim for 7–9 hours sleep', time: '10:30 PM bedtime target' },
    ],
  },
  {
    id: 'communication',
    title: 'English communication',
    subtitle: 'Listen, speak, learn vocabulary and record yourself.',
    artBg: '#fceaf2',
    tasks: [
      { key: 'base-13', title: 'Listen to English', time: '6:15–6:25 PM' },
      { key: 'base-14', title: 'Speak aloud / mirror practice', time: '6:25–6:35 PM' },
      { key: 'base-15', title: 'Learn 5 useful words', time: '6:35–6:40 PM' },
      { key: 'base-16', title: 'Record and review your speaking', time: '6:40–6:45 PM' },
    ],
  },
  {
    id: 'personal',
    title: 'Personal time',
    subtitle: 'Gaming and Bigg Boss are planned breaks, not distractions.',
    artBg: '#f0eaff',
    tasks: [
      { key: 'base-17', title: 'Gaming time 1', time: '5:30–6:15 PM' },
      { key: 'base-18', title: 'Gaming time 2', time: '8:30–9:15 PM' },
      { key: 'base-19', title: 'Bigg Boss', time: '9:30–10:30 PM' },
    ],
  },
];

export function isSemesterStarted(dateKey) {
  return dateKey >= SEMESTER_START_DATE;
}

export function getCategoriesForDate(dateKey) {
  const studyCategory = isSemesterStarted(dateKey)
    ? SEMESTER_STUDY_CATEGORY
    : PRE_SEMESTER_STUDY_CATEGORY;
  return [studyCategory, ...SHARED_CATEGORIES];
}

export function getBaseTasksForDate(dateKey) {
  return getCategoriesForDate(dateKey).flatMap((cat) => cat.tasks);
}

export const SCHEDULE_ROWS = [
  { when: '5:45 AM', activity: 'Wake up · water · freshen up', meal: 'Start calmly' },
  { when: '6:00 AM', activity: 'Exercise / gentle movement', meal: 'Fitness' },
  {
    when: '7:15 AM',
    activity: 'Breakfast',
    meal: 'Idli + sambar + egg / paneer',
    img: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=160&h=120&fit=crop',
    alt: 'Idli and sambar breakfast',
  },
  {
    when: '10:30 AM',
    activity: 'Small snack',
    meal: 'Fruit + a few nuts',
    img: 'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=160&h=120&fit=crop',
    alt: 'Fruit snack',
  },
  {
    when: '12:45 PM',
    activity: 'Lunch',
    meal: 'Rice + dal / sambar + vegetables + protein',
    img: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=160&h=120&fit=crop',
    alt: 'Balanced lunch bowl',
  },
  {
    when: '4:30 PM',
    activity: 'Evening snack',
    meal: 'Sundal / chickpeas / buttermilk',
    img: 'https://images.unsplash.com/photo-1637949907734-d5583aa35b41?w=160&h=120&fit=crop',
    alt: 'Chickpea snack',
  },
  {
    when: '7:45 PM',
    activity: 'Dinner',
    meal: 'Chapati + dal + vegetables / dosa + sambar',
    img: 'https://images.unsplash.com/photo-1666251368166-0dbc08a6f858?w=160&h=120&fit=crop',
    alt: 'Chapati, dal and vegetable dinner',
  },
  { when: '10:30 PM', activity: 'Sleep', meal: 'Aim for 7–9 hours' },
];

export const FALLBACK_MEAL_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 48"><rect width="64" height="48" rx="8" fill="#eef1f5"/><circle cx="32" cy="24" r="14" fill="#d9e0ee"/><circle cx="32" cy="24" r="9" fill="#fff"/></svg>'
  );
