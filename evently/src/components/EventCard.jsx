import { COLORS, RSVP } from '../data/constants.js';
import { fmtD, fmtT } from '../utils/helpers.js';

const RsvpChip = ({rsvp}) => {
  const r=RSVP[rsvp];
  return <span className={`d-rsvp ${r.cls}`}>{r.icon} {r.label}</span>;
};

function EventCard({ ev, onOpen, onEdit, onDel }) {
  const c = COLORS[ev.color]||COLORS.blue;
  return (
    <div className="d-card" onClick={()=>onOpen(ev)}>
      <div className="d-card-shine"/>
      <div className="d-card-top">
        <div className="d-card-date">{fmtD(ev.date)} · {fmtT(ev.date)}</div>
        <div className="d-card-dot" style={{background:c.hex}}/>
      </div>
      <div className="d-card-body">
        <div className="d-card-title">{ev.title}</div>
        {ev.location && <div className="d-card-loc">📍 {ev.location}</div>}
        <div className="d-card-desc">{ev.description||'No description.'}</div>
      </div>
      <div className="d-card-foot">
        <RsvpChip rsvp={ev.rsvp}/>
        <div className="d-card-acts" onClick={e=>e.stopPropagation()}>
          <button className="d-ico-btn" onClick={()=>onEdit(ev)}>✏️</button>
          <button className="d-ico-btn" onClick={()=>onDel(ev.id)}>🗑️</button>
        </div>
      </div>
    </div>
  );
}

export default EventCard;
