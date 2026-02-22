// AI-powered voice input parser for meeting creation
// Extracts meeting details from natural language speech

export const parseMeetingFromSpeech = (transcript) => {
  const text = transcript.toLowerCase();
  
  // Initialize meeting object
  const meeting = {
    title: '',
    date: '',
    location: '',
    description: '',
    meetingType: '',
    invitees: []
  };

  // Extract meeting type
  if (text.includes('decision meeting') || text.includes('decision')) {
    meeting.meetingType = 'decision';
    meeting.title = 'Decision Meeting';
  } else if (text.includes('brainstorm') || text.includes('brainstorming')) {
    meeting.meetingType = 'brainstorm';
    meeting.title = 'Brainstorming Session';
  } else if (text.includes('one on one') || text.includes('1-on-1') || text.includes('one-on-one')) {
    meeting.meetingType = 'oneOnOne';
    meeting.title = '1-on-1 Meeting';
  } else if (text.includes('standup') || text.includes('stand up') || text.includes('daily sync')) {
    meeting.meetingType = 'sync';
    meeting.title = 'Daily Standup';
  } else if (text.includes('retrospective') || text.includes('retro')) {
    meeting.meetingType = 'review';
    meeting.title = 'Sprint Retrospective';
  } else if (text.includes('review')) {
    meeting.meetingType = 'review';
    meeting.title = 'Review Meeting';
  } else if (text.includes('planning')) {
    meeting.meetingType = 'planning';
    meeting.title = 'Planning Meeting';
  }

  // Extract custom title (override if found)
  const titlePatterns = [
    /(?:schedule|create|set up|book|plan)\s+(?:a|an)?\s*(?:meeting|session)?\s+(?:about|for|regarding|on)\s+([^,\.]+)/i,
    /(?:meeting|session)\s+(?:about|for|regarding|on)\s+([^,\.]+)/i,
    /(?:called|titled|named)\s+([^,\.]+)/i
  ];
  
  for (const pattern of titlePatterns) {
    const match = transcript.match(pattern);
    if (match && match[1]) {
      meeting.title = match[1].trim();
      break;
    }
  }

  // Extract date and time
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  
  // Time extraction
  let hour = 14; // default 2 PM
  let minute = 0;
  
  const timePatterns = [
    /at\s+(\d{1,2})(?::(\d{2}))?\s*(am|pm)/i,
    /(\d{1,2})(?::(\d{2}))?\s*(am|pm)/i,
    /at\s+(\d{1,2})\s*o'?clock/i
  ];
  
  for (const pattern of timePatterns) {
    const match = text.match(pattern);
    if (match) {
      hour = parseInt(match[1]);
      minute = match[2] ? parseInt(match[2]) : 0;
      const period = match[3]?.toLowerCase();
      
      if (period === 'pm' && hour !== 12) hour += 12;
      if (period === 'am' && hour === 12) hour = 0;
      break;
    }
  }

  // Date extraction
  let targetDate = today;
  
  if (text.includes('tomorrow')) {
    targetDate = tomorrow;
  } else if (text.includes('today')) {
    targetDate = today;
  } else if (text.includes('next week')) {
    targetDate = new Date(today);
    targetDate.setDate(targetDate.getDate() + 7);
  } else {
    // Check for specific days
    const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
    const currentDay = today.getDay();
    
    for (let i = 0; i < days.length; i++) {
      if (text.includes(days[i])) {
        const targetDay = i + 1; // Monday = 1
        let daysUntil = (targetDay - currentDay + 7) % 7;
        if (daysUntil === 0) daysUntil = 7; // Next week if same day
        
        targetDate = new Date(today);
        targetDate.setDate(targetDate.getDate() + daysUntil);
        break;
      }
    }
  }
  
  targetDate.setHours(hour, minute, 0, 0);
  meeting.date = targetDate.toISOString().slice(0, 16);

  // Extract location
  const locationPatterns = [
    /(?:at|in|location)\s+([^,\.]+?)(?:\s+(?:with|about|on|at\s+\d)|$)/i,
    /(?:room|office|building)\s+([^,\.]+)/i
  ];
  
  for (const pattern of locationPatterns) {
    const match = transcript.match(pattern);
    if (match && match[1] && !match[1].match(/\d{1,2}(?::\d{2})?\s*(?:am|pm)/i)) {
      meeting.location = match[1].trim();
      break;
    }
  }

  // Extract invitees (email addresses)
  const emailPattern = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g;
  const emails = transcript.match(emailPattern);
  if (emails) {
    meeting.invitees = [...new Set(emails)]; // Remove duplicates
  }

  // Extract description
  const descPatterns = [
    /(?:about|regarding|to discuss)\s+([^,\.]+)/i,
    /(?:description|details):\s*([^,\.]+)/i
  ];
  
  for (const pattern of descPatterns) {
    const match = transcript.match(pattern);
    if (match && match[1]) {
      meeting.description = match[1].trim();
      break;
    }
  }

  return meeting;
};

// Generate helpful suggestions based on partial input
export const getVoiceSuggestions = () => {
  return [
    "Schedule a decision meeting tomorrow at 2 PM",
    "Create a brainstorming session on Friday at 10 AM in Conference Room A",
    "Set up a 1-on-1 with john@company.com next Monday at 3 PM",
    "Book a standup meeting today at 9 AM",
    "Plan a retrospective meeting next week"
  ];
};
