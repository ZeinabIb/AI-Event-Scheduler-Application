import { useState } from 'react';
import { COLORS, RSVP, AI_SUGGESTIONS, MEETING_TYPES, MEETING_TEMPLATES } from '../data/constants.js';
import MeetingAgenda from './MeetingAgenda.jsx';
import ActionItems from './ActionItems.jsx';

function EventForm({ event, onSave, onCancel }) {
  const [f, setF] = useState(event||{title:'',date:'',location:'',description:'',rsvp:'upcoming',invitees:[],color:'blue',meetingType:'',agenda:[],actionItems:[],prepChecklist:[]});
  const [inv, setInv] = useState('');
  const [ai, setAi]   = useState('');
  const [showMeetingFeatures, setShowMeetingFeatures] = useState(!!event?.meetingType);
  const s = (k,v) => setF(p=>({...p,[k]:v}));
  const addInv = () => { const e=inv.trim(); if(e&&!f.invitees.includes(e)){s('invitees',[...f.invitees,e]);setInv('');} };
  const remInv = e => s('invitees',f.invitees.filter(x=>x!==e));
  const getAI = () => { const fn=AI_SUGGESTIONS[Math.floor(Math.random()*AI_SUGGESTIONS.length)]; setAi(fn(f)); };
  const loadTemplate = (templateKey) => {
    const template = MEETING_TEMPLATES[templateKey];
    if (template) {
      setF(p => ({
        ...p,
        title: template.title,
        meetingType: template.type,
        agenda: template.agenda,
        prepChecklist: template.prepChecklist,
        color: MEETING_TYPES[template.type]?.color || p.color,
      }));
      setShowMeetingFeatures(true);
    }
  };

  const submit = e => { e.preventDefault(); if(!f.title||!f.date) return; onSave({...f,id:f.id||Date.now()}); };

  return (
    <form onSubmit={submit}>
      <div className="d-fg">
        <label className="d-flbl">Meeting Templates</label>
        <div className="meeting-templates">
          {Object.entries(MEETING_TEMPLATES).map(([key, template]) => (
            <button
              key={key}
              type="button"
              className="d-btn d-btn-secondary d-btn-sm"
              onClick={() => loadTemplate(key)}
              style={{ marginRight: 6, marginBottom: 6 }}
            >
              {MEETING_TYPES[template.type]?.icon} {template.title}
            </button>
          ))}
        </div>
      </div>

      <div className="d-fg">
        <label className="d-flbl">Event Title *</label>
        <input className="d-fi" type="text" placeholder="e.g. Team Kickoff"
          value={f.title} onChange={e=>s('title',e.target.value)} required/>
      </div>

      {showMeetingFeatures && (
        <div className="d-fg">
          <label className="d-flbl">Meeting Type</label>
          <select className="d-fi" value={f.meetingType} onChange={e=>s('meetingType',e.target.value)}>
            <option value="">General Event</option>
            {Object.entries(MEETING_TYPES).map(([k,v])=>(
              <option key={k} value={k}>{v.icon} {v.label}</option>
            ))}
          </select>
        </div>
      )}
      <div className="d-frow">
        <div className="d-fg">
          <label className="d-flbl">Date & Time *</label>
          <input className="d-fi" type="datetime-local"
            value={f.date} onChange={e=>s('date',e.target.value)} required/>
        </div>
        <div className="d-fg">
          <label className="d-flbl">Status</label>
          <select className="d-fi" value={f.rsvp} onChange={e=>s('rsvp',e.target.value)}>
            {Object.entries(RSVP).map(([k,v])=><option key={k} value={k}>{v.icon} {v.label}</option>)}
          </select>
        </div>
      </div>
      <div className="d-fg">
        <label className="d-flbl">Location</label>
        <input className="d-fi" type="text" placeholder="e.g. Conference Room A or Zoom"
          value={f.location} onChange={e=>s('location',e.target.value)}/>
      </div>
      <div className="d-fg">
        <label className="d-flbl">Description</label>
        <textarea className="d-fi d-fte" placeholder="What's this event about?"
          value={f.description} onChange={e=>s('description',e.target.value)}/>
      </div>
      <div className="d-fg">
        <label className="d-flbl">Color</label>
        <div className="d-swatches">
          {Object.entries(COLORS).map(([k,v])=>(
            <div key={k} className={`d-sw${f.color===k?' on':''}`}
              style={{background:v.hex}} onClick={()=>s('color',k)}/>
          ))}
        </div>
      </div>
      <div className="d-fg">
        <label className="d-flbl" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span>Meeting Features</span>
          <button
            type="button"
            className="d-btn d-btn-ghost d-btn-sm"
            onClick={() => setShowMeetingFeatures(!showMeetingFeatures)}
            style={{ padding: '2px 8px', fontSize: '0.7rem' }}
          >
            {showMeetingFeatures ? 'Hide' : 'Show'}
          </button>
        </label>
      </div>

      {showMeetingFeatures && (
        <>
          <MeetingAgenda
            agenda={f.agenda}
            onChange={(agenda) => s('agenda', agenda)}
          />

          <ActionItems
            actionItems={f.actionItems}
            onChange={(actionItems) => s('actionItems', actionItems)}
          />

          {f.prepChecklist?.length > 0 && (
            <div className="d-fg">
              <div className="d-flbl">Preparation Checklist</div>
              <div className="prep-checklist">
                {f.prepChecklist.map((item, i) => (
                  <div key={i} className="prep-item">
                    <span style={{ color: 'var(--d-text2)', fontSize: '0.85rem' }}>• {item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      <div className="d-fg">
        <label className="d-flbl">Invite by Email</label>
        <div className="d-inv-sec">
          <div className="d-inv-row">
            <input className="d-fi" type="email" placeholder="colleague@example.com" style={{flex:1}}
              value={inv} onChange={e=>setInv(e.target.value)}
              onKeyDown={e=>e.key==='Enter'&&(e.preventDefault(),addInv())}/>
            <button type="button" className="d-btn d-btn-secondary d-btn-sm" onClick={addInv}>Add</button>
          </div>
          {f.invitees.length>0&&(
            <div className="d-chips">
              {f.invitees.map(em=>(
                <span key={em} className="d-chip">{em}
                  <button type="button" onClick={()=>remInv(em)}>×</button>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
      <button type="button" className="d-btn d-btn-secondary d-btn-sm" onClick={getAI}>✦ AI Suggestion</button>
      {ai&&(
        <div className="d-ai-box">
          <div className="d-ai-lbl">✦ AI Insight</div>
          <p>{ai}</p>
        </div>
      )}
      <div className="d-facts">
        <button type="button" className="d-btn d-btn-secondary" onClick={onCancel}>Cancel</button>
        <button type="submit" className="d-btn d-btn-primary">{event?'Save Changes':'Create Event'}</button>
      </div>
    </form>
  );
}

export default EventForm;
