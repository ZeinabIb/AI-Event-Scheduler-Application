import { useState, useEffect, useMemo } from 'react';
import { SEED_EVENTS, AI_TIPS } from '../data/constants.js';
import EventCard from './EventCard.jsx';
import EventForm from './EventForm.jsx';
import EventDetail from './EventDetail.jsx';
import CalendarView from './CalendarView.jsx';
import Toast from './Toast.jsx';
import ThemeToggle from './ThemeToggle.jsx';
import VoiceInput from './VoiceInput.jsx';
import '../styles/dashboard.css';

function Dashboard({ user, onLogout }) {
  const [events,setEvents] = useState(SEED_EVENTS);
  const [view,setView]     = useState('list');
  const [tab,setTab]       = useState('all');
  const [search,setSearch] = useState('');
  const [fr,setFr]         = useState('all');
  const [dateFrom,setDateFrom] = useState('');
  const [dateTo,setDateTo] = useState('');
  const [modal,setModal]   = useState(null);
  const [toast,setToast]   = useState(null);
  const [nav,setNav]       = useState('events');
  const [tipIdx]           = useState(()=>Math.floor(Math.random()*AI_TIPS.length));

  const go = (id) => {
    setNav(id);
    if(id==='calendar'){ setView('calendar'); }
    else { setView('list'); if(id==='upcoming'){setTab('upcoming');setFr('all');} else if(id==='attending'){setTab('all');setFr('attending');} else {setTab('all');setFr('all');} }
  };

  const filtered = useMemo(()=>{
    const now=new Date(); let list=[...events];
    if(tab==='upcoming') list=list.filter(e=>new Date(e.date)>=now);
    if(tab==='past')     list=list.filter(e=>new Date(e.date)<now);
    if(fr!=='all')       list=list.filter(e=>e.rsvp===fr);
    if(search.trim()){const q=search.toLowerCase(); list=list.filter(e=>e.title.toLowerCase().includes(q)||(e.location||'').toLowerCase().includes(q)||(e.description||'').toLowerCase().includes(q)||(e.invitees||[]).some(i=>i.toLowerCase().includes(q)));}
    if(dateFrom){list=list.filter(e=>new Date(e.date)>=new Date(dateFrom));}
    if(dateTo){list=list.filter(e=>new Date(e.date)<=new Date(dateTo));}
    return list.sort((a,b)=>new Date(a.date)-new Date(b.date));
  },[events,tab,fr,search,dateFrom,dateTo]);

  const stats = useMemo(()=>({total:events.length,attending:events.filter(e=>e.rsvp==='attending').length,upcoming:events.filter(e=>new Date(e.date)>=new Date()).length,maybe:events.filter(e=>e.rsvp==='maybe').length}),[events]);

  const saveEv = ev => { setEvents(prev=>{const i=prev.findIndex(e=>e.id===ev.id); if(i>=0){const n=[...prev];n[i]=ev;return n;} return [...prev,ev];}); setModal(null); setToast(events.find(e=>e.id===ev.id)?'✅ Event updated':'🎉 Event created!'); };
  const delEv  = id => { setEvents(prev=>prev.filter(e=>e.id!==id)); setToast('🗑️ Event deleted'); };
  const rsvpEv = (id,rsvp) => { setEvents(prev=>prev.map(e=>e.id===id?{...e,rsvp}:e)); setToast(`RSVP → ${['upcoming','attending','maybe','declined'].find(k=>k===rsvp)}`); };
  const openDet = ev => setModal({type:'detail',ev});
  const handleVoiceMeeting = (meeting) => {
    setEvents(prev => [...prev, meeting]);
    setModal(null);
    setToast('🎤 Meeting created from voice!');
  };

  useEffect(()=>{
    if(modal?.type==='detail'){const f=events.find(e=>e.id===modal.ev.id); if(f&&JSON.stringify(f)!==JSON.stringify(modal.ev)) setModal({type:'detail',ev:f});}
  },[events]);

  const initials = user.name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
  const NAVS=[
    {id:'events',ico:'🗓',icl:'rgba(10,132,255,0.2)',label:'My Events',badge:stats.total},
    {id:'upcoming',ico:'⚡',icl:'rgba(255,159,10,0.2)',label:'Upcoming',badge:stats.upcoming},
    {id:'attending',ico:'✅',icl:'rgba(48,209,88,0.2)',label:'Attending'},
    {id:'calendar',ico:'📅',icl:'rgba(191,90,242,0.2)',label:'Calendar'},
  ];

  return (
    <div className="d-layout">
      <aside className="d-sidebar">
        <div className="d-sidebar-logo">
          <div className="d-logo-text">Event<span>ly</span></div>
          <div className="d-logo-sub">Event Scheduler</div>
        </div>
        <nav className="d-nav">
          <div className="d-nav-section">Menu</div>
          {NAVS.map(item=>(
            <button key={item.id} className={`d-nav-item${nav===item.id?' act':''}`} onClick={()=>go(item.id)}>
              <span className="d-nav-ico" style={{background:item.icl}}>{item.ico}</span>
              {item.label}
              {item.badge!=null&&<span className="d-nav-badge">{item.badge}</span>}
            </button>
          ))}
        </nav>
        <div className="d-sidebar-user" onClick={onLogout} title="Sign out">
          <div className="d-avatar">{initials}</div>
          <div>
            <div className="d-uname">{user.name}</div>
            <div className="d-uemail">{user.email}</div>
          </div>
          <span style={{marginLeft:'auto',color:'var(--d-text3)',fontSize:'0.75rem'}}>↩</span>
        </div>
      </aside>

      <main className="d-main">
        <div className="d-topbar">
          <div className="d-topbar-title">{view==='calendar'?'Calendar':'Events'}</div>
          <div className="d-topbar-right">
            <ThemeToggle />
            <button className="d-btn d-btn-secondary d-btn-sm"
              onClick={()=>setModal({type:'voice'})}
              title="Create meeting with voice">
              🎤 Voice
            </button>
            <button className="d-btn d-btn-secondary d-btn-sm"
              onClick={()=>{ const nv=view==='list'?'calendar':'list'; setView(nv); setNav(nv==='calendar'?'calendar':'events'); }}>
              {view==='list'?'📅 Calendar':'☰ List'}
            </button>
            <button className="d-btn d-btn-primary" onClick={()=>setModal({type:'create'})}>
              + New Event
            </button>
          </div>
        </div>

        <div className="d-content">
          <div className="d-stats">
            {[
              {num:stats.total,    lbl:'Total Events', ico:'🗓', col:'var(--d-blue)',   bg:'rgba(10,132,255,0.14)',  orb:'#0a84ff'},
              {num:stats.attending,lbl:'Attending',    ico:'✅', col:'var(--d-green)',  bg:'rgba(48,209,88,0.14)',   orb:'#30d158'},
              {num:stats.upcoming, lbl:'Upcoming',     ico:'⚡', col:'var(--d-orange)', bg:'rgba(255,159,10,0.14)',  orb:'#ff9f0a'},
              {num:stats.maybe,    lbl:'Maybe',        ico:'🤔', col:'var(--d-purple)', bg:'rgba(191,90,242,0.14)',  orb:'#bf5af2'},
            ].map((s,i)=>(
              <div key={i} className="d-stat">
                <div className="d-stat-ico" style={{background:s.bg}}>{s.ico}</div>
                <div className="d-stat-num" style={{color:s.col}}>{s.num}</div>
                <div className="d-stat-lbl">{s.lbl}</div>
                <div className="d-stat-orb" style={{background:s.orb}}/>
              </div>
            ))}
          </div>

          <div className="d-ai-tip">
            <div className="d-tip-ico">✦</div>
            <span><strong style={{color:'var(--d-blue)'}}>AI Insight — </strong>{AI_TIPS[tipIdx]}</span>
          </div>

          {view==='list' ? (
            <>
              <div className="d-segment">
                {[['all','All'],['upcoming','Upcoming'],['past','Past']].map(([k,v])=>(
                  <button key={k} className={`d-seg${tab===k?' act':''}`} onClick={()=>setTab(k)}>{v}</button>
                ))}
              </div>

              <div className="d-toolbar">
                <div className="d-search-wrap">
                  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
                  </svg>
                  <input className="d-search" type="text" placeholder="Search events..."
                    value={search} onChange={e=>setSearch(e.target.value)}/>
                </div>
                <input className="d-date-filter" type="date" placeholder="From"
                  value={dateFrom} onChange={e=>setDateFrom(e.target.value)}
                  title="Filter from date"/>
                <input className="d-date-filter" type="date" placeholder="To"
                  value={dateTo} onChange={e=>setDateTo(e.target.value)}
                  title="Filter to date"/>
                {(dateFrom||dateTo)&&<button className="d-btn d-btn-ghost d-btn-sm" onClick={()=>{setDateFrom('');setDateTo('');}}>Clear Dates</button>}
                <div className="d-pills">
                  {[['all','All','p-all'],['attending','✅ Attending','p-att'],['maybe','🤔 Maybe','p-may'],['declined','❌ Declined','p-dec'],['upcoming','📅 Upcoming','p-upc']].map(([k,v,c])=>(
                    <button key={k} className={`d-pill ${c}${fr===k?' on':''}`}
                      onClick={()=>setFr(fr===k&&k!=='all'?'all':k)}>{v}</button>
                  ))}
                </div>
              </div>

              <div className="d-grid">
                {filtered.length===0 ? (
                  <div className="d-empty">
                    <div className="d-empty-ico">📭</div>
                    <h3>No events found</h3>
                    <p>Adjust your filters or create a new event.</p>
                  </div>
                ) : filtered.map(ev=>(
                  <EventCard key={ev.id} ev={ev} onOpen={openDet}
                    onEdit={e=>setModal({type:'edit',ev:e})} onDel={delEv}/>
                ))}
              </div>
            </>
          ) : (
            <CalendarView events={events} onOpen={openDet}/>
          )}
        </div>
      </main>

      {(modal?.type==='create'||modal?.type==='edit')&&(
        <div className="d-overlay" onClick={()=>setModal(null)}>
          <div className="d-modal" onClick={e=>e.stopPropagation()}>
            <div className="d-mhdr">
              <div className="d-mtitle">{modal.type==='create'?'Create Event':'Edit Event'}</div>
              <button className="d-mclose" onClick={()=>setModal(null)}>✕</button>
            </div>
            <div className="d-mbody">
              <EventForm event={modal.ev} onSave={saveEv} onCancel={()=>setModal(null)}/>
            </div>
          </div>
        </div>
      )}

      {modal?.type==='detail'&&(
        <div className="d-overlay" onClick={()=>setModal(null)}>
          <div className="d-modal" onClick={e=>e.stopPropagation()}>
            <EventDetail ev={modal.ev} onClose={()=>setModal(null)} onEdit={ev=>setModal({type:'edit',ev})} onDel={delEv} onRsvp={rsvpEv}/>
          </div>
        </div>
      )}

      {modal?.type==='voice'&&(
        <div className="d-overlay" onClick={()=>setModal(null)}>
          <div className="d-modal" onClick={e=>e.stopPropagation()}>
            <VoiceInput onMeetingCreated={handleVoiceMeeting} onClose={()=>setModal(null)}/>
          </div>
        </div>
      )}

      {toast&&<Toast msg={toast}/>}
    </div>
  );
}

export default Dashboard;
