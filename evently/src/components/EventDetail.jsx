import { COLORS, RSVP, MEETING_TYPES } from '../data/constants.js';
import { fmtD, fmtT } from '../utils/helpers.js';

const RsvpChip = ({rsvp}) => {
  const r=RSVP[rsvp];
  return <span className={`d-rsvp ${r.cls}`}>{r.icon} {r.label}</span>;
};

function EventDetail({ ev, onClose, onEdit, onDel, onRsvp }) {
  const c = COLORS[ev.color]||COLORS.blue;
  return (
    <div>
      <div className="d-dhero" style={{background:`linear-gradient(90deg,${c.hex},${c.hex}77)`}}/>
      <div style={{padding:'20px 22px'}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:6}}>
          <div className="d-dtitle">{ev.title}</div>
          <button className="d-mclose" onClick={onClose}>✕</button>
        </div>
        <RsvpChip rsvp={ev.rsvp}/>
        {ev.meetingType && (
          <div className="meeting-type-badge">
            {MEETING_TYPES[ev.meetingType]?.icon} {MEETING_TYPES[ev.meetingType]?.label}
          </div>
        )}
        <div className="d-dmeta">
          <div className="d-drow"><div className="d-dico">📅</div><span>{fmtD(ev.date)} at {fmtT(ev.date)}</span></div>
          {ev.location&&<div className="d-drow"><div className="d-dico">📍</div><span>{ev.location}</span></div>}
          {ev.invitees?.length>0&&<div className="d-drow"><div className="d-dico">👥</div><span>{ev.invitees.length} invited</span></div>}
        </div>
        {ev.description&&<p className="d-ddesc">{ev.description}</p>}
        
        {ev.agenda?.length > 0 && (
          <div style={{marginBottom:18}}>
            <div className="d-flbl" style={{marginBottom:7}}>Meeting Agenda</div>
            <div className="prep-checklist">
              {ev.agenda.map((item, i) => (
                <div key={i} style={{display:'flex',justifyContent:'space-between',padding:'6px 0',borderBottom:i<ev.agenda.length-1?'1px solid var(--d-border)':'none'}}>
                  <span style={{color:'var(--d-text)'}}>{item.topic}</span>
                  <span style={{color:'var(--d-text3)',fontSize:'0.8rem'}}>{item.duration} min</span>
                </div>
              ))}
              <div style={{marginTop:8,paddingTop:8,borderTop:'1px solid var(--d-border)',fontWeight:600}}>
                <span>Total Duration: {ev.agenda.reduce((sum, item) => sum + item.duration, 0)} minutes</span>
              </div>
            </div>
          </div>
        )}
        
        {ev.actionItems?.length > 0 && (
          <div style={{marginBottom:18}}>
            <div className="d-flbl" style={{marginBottom:7}}>Action Items</div>
            <div className="prep-checklist">
              {ev.actionItems.map((item, i) => (
                <div key={i} style={{padding:'6px 0',borderBottom:i<ev.actionItems.length-1?'1px solid var(--d-border)':'none'}}>
                  <div style={{display:'flex',alignItems:'center',gap:8}}>
                    <input type="checkbox" checked={item.completed} readOnly className="action-checkbox" />
                    <span style={{flex:1,color:item.completed?'var(--d-text3)':'var(--d-text)',textDecoration:item.completed?'line-through':'none'}}>{item.task}</span>
                  </div>
                  {(item.owner || item.dueDate) && (
                    <div style={{marginTop:4,marginLeft:26,fontSize:'0.75rem',color:'var(--d-text3)'}}>
                      {item.owner && <span>👤 {item.owner}</span>}
                      {item.owner && item.dueDate && <span> • </span>}
                      {item.dueDate && <span>📅 {new Date(item.dueDate).toLocaleDateString()}</span>}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
        
        {ev.prepChecklist?.length > 0 && (
          <div style={{marginBottom:18}}>
            <div className="d-flbl" style={{marginBottom:7}}>Preparation Checklist</div>
            <div className="prep-checklist">
              {ev.prepChecklist.map((item, i) => (
                <div key={i} className="prep-item">
                  <span style={{color:'var(--d-text2)',fontSize:'0.85rem'}}>• {item}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        {ev.invitees?.length>0&&(
          <div style={{marginBottom:18}}>
            <div className="d-flbl" style={{marginBottom:7}}>Invitees</div>
            <div className="d-chips">{ev.invitees.map(em=><span key={em} className="d-chip">{em}</span>)}</div>
          </div>
        )}
        <div className="d-flbl" style={{marginBottom:9}}>Your RSVP</div>
        <div className="d-rsvp-row">
          {Object.entries(RSVP).map(([k,v])=>(
            <button key={k} className={`d-ropt${ev.rsvp===k?' s-'+k:''}`} onClick={()=>onRsvp(ev.id,k)}>
              <span className="ri">{v.icon}</span>{v.label}
            </button>
          ))}
        </div>
        <div className="d-dfoot">
          <button className="d-btn d-btn-danger d-btn-sm" onClick={()=>{onDel(ev.id);onClose();}}>Delete</button>
          <div style={{display:'flex',gap:8}}>
            <button className="d-btn d-btn-secondary" onClick={onClose}>Close</button>
            <button className="d-btn d-btn-primary" onClick={()=>{onEdit(ev);onClose();}}>Edit</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EventDetail;
