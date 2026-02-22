export const COLORS = {
  blue:{hex:'#0a84ff'},green:{hex:'#30d158'},orange:{hex:'#ff9f0a'},
  purple:{hex:'#bf5af2'},pink:{hex:'#ff375f'},teal:{hex:'#5ac8fa'},
};

export const RSVP = {
  upcoming:{label:'Upcoming',icon:'📅',cls:'r-upcoming'},
  attending:{label:'Attending',icon:'✅',cls:'r-attending'},
  maybe:{label:'Maybe',icon:'🤔',cls:'r-maybe'},
  declined:{label:'Declined',icon:'❌',cls:'r-declined'},
};

export const AI_TIPS = [
  "Friday evening events get 3× more RSVPs than Monday mornings — timing matters.",
  "A clear description increases attendance by ~40%. Tell people exactly what to expect.",
  "Send invites at least 2 weeks in advance for the best response rates.",
  "Physical locations get 2× engagement over virtual-only events.",
];

export const AI_SUGGESTIONS = [
  f => `Consider a virtual fallback for "${f.location||'your venue'}" in case of last-minute changes.`,
  f => `"${f.title||'This event'}" looks great — a one-sentence hook in the description will boost RSVPs.`,
  f => f.invitees?.length ? `You have ${f.invitees.length} invitee(s). Sweet spot is 5–15 for best engagement.` : "Add invitees to start collecting RSVPs.",
  () => "Sending a reminder 24 h before the event reduces no-shows by 30%.",
];

export const MEETING_TYPES = {
  decision: { label: 'Decision Meeting', icon: '⚖️', duration: 50, color: 'blue' },
  brainstorm: { label: 'Brainstorming', icon: '💡', duration: 90, color: 'purple' },
  review: { label: 'Review', icon: '👀', duration: 50, color: 'orange' },
  planning: { label: 'Planning', icon: '📋', duration: 120, color: 'teal' },
  sync: { label: 'Sync/Standup', icon: '🔄', duration: 25, color: 'green' },
  oneOnOne: { label: '1-on-1', icon: '👥', duration: 50, color: 'pink' },
};

export const MEETING_TEMPLATES = {
  decision: {
    title: 'Decision Meeting',
    type: 'decision',
    agenda: [
      { topic: 'Context & Background', duration: 5 },
      { topic: 'Options Analysis', duration: 15 },
      { topic: 'Discussion & Questions', duration: 15 },
      { topic: 'Decision & Next Steps', duration: 10 },
    ],
    prepChecklist: ['Review pre-read materials', 'Prepare questions', 'Identify decision criteria'],
  },
  brainstorm: {
    title: 'Brainstorming Session',
    type: 'brainstorm',
    agenda: [
      { topic: 'Problem Definition', duration: 5 },
      { topic: 'Silent Idea Generation', duration: 10 },
      { topic: 'Idea Sharing Round-Robin', duration: 20 },
      { topic: 'Grouping & Discussion', duration: 20 },
      { topic: 'Voting & Prioritization', duration: 10 },
    ],
    prepChecklist: ['Understand the problem', 'Come with initial ideas', 'Open mindset'],
  },
  oneOnOne: {
    title: '1-on-1 Meeting',
    type: 'oneOnOne',
    agenda: [
      { topic: 'How are you?', duration: 5 },
      { topic: 'Your Topics', duration: 15 },
      { topic: 'My Topics', duration: 10 },
      { topic: 'Growth & Development', duration: 10 },
      { topic: 'Actions', duration: 5 },
    ],
    prepChecklist: ['Prepare topics to discuss', 'Review previous action items', 'Think about goals'],
  },
  standup: {
    title: 'Daily Standup',
    type: 'sync',
    agenda: [
      { topic: 'What did you do yesterday?', duration: 8 },
      { topic: 'What will you do today?', duration: 8 },
      { topic: 'Any blockers?', duration: 9 },
    ],
    prepChecklist: ['Review your tasks', 'Identify blockers', 'Keep it brief'],
  },
  retrospective: {
    title: 'Sprint Retrospective',
    type: 'review',
    agenda: [
      { topic: 'Set the Stage', duration: 5 },
      { topic: 'Gather Data', duration: 15 },
      { topic: 'Generate Insights', duration: 15 },
      { topic: 'Decide Actions', duration: 15 },
      { topic: 'Close', duration: 10 },
    ],
    prepChecklist: ['Reflect on sprint', 'Note what went well', 'Note what to improve'],
  },
};

export const SEED_EVENTS = [
  {id:1,title:'DECISION: Q2 Roadmap',date:'2026-03-10T09:00',location:'The Grand Conference Room',description:'Annual planning session for Q2 initiatives. Come prepared with your OKRs and project proposals.',rsvp:'attending',invitees:['alex@co.com','sara@co.com'],color:'blue',meetingType:'decision',agenda:[{topic:'Context & Background',duration:5},{topic:'Options Analysis',duration:15},{topic:'Discussion',duration:15},{topic:'Decision',duration:10}],actionItems:[]},
  {id:2,title:'Product Launch Party',date:'2026-03-15T18:30',location:'Rooftop Lounge, 5th Ave',description:'Celebrating the launch of our new product line! Drinks, snacks, and a short demo from the team.',rsvp:'attending',invitees:['everyone@co.com'],color:'purple',actionItems:[]},
  {id:3,title:'REVIEW: Design System',date:'2026-02-28T14:00',location:'Studio B',description:'Monthly design system review — bring your latest mockups and component updates.',rsvp:'maybe',invitees:[],color:'pink',meetingType:'review',agenda:[],actionItems:[]},
  {id:4,title:'Workshop: AI Tools for Devs',date:'2026-03-22T10:00',location:'Main Auditorium',description:'Hands-on workshop covering Claude, Cursor, and modern AI-assisted development workflows.',rsvp:'upcoming',invitees:['dev@co.com'],color:'teal',actionItems:[]},
];
