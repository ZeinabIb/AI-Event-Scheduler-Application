import { useState, useMemo } from 'react';
import { COLORS } from '../data/constants.js';

function CalendarView({ events, onOpen }) {
  const today = new Date();
  const [cur,setCur] = useState({y:today.getFullYear(),m:today.getMonth()});
  const mName = new Date(cur.y,cur.m,1).toLocaleDateString('en-US',{month:'long',year:'numeric'});
  const days = useMemo(()=>{
    const first=new Date(cur.y,cur.m,1).getDay();
    const last=new Date(cur.y,cur.m+1,0).getDate();
    const cells=[];
    for(let i=0;i<first;i++) cells.push({date:new Date(cur.y,cur.m,-first+i+1),cur:false});
    for(let d=1;d<=last;d++) cells.push({date:new Date(cur.y,cur.m,d),cur:true});
    while(cells.length%7!==0){const l=cells[cells.length-1].date;cells.push({date:new Date(l.getTime()+86400000),cur:false});}
    return cells;
  },[cur]);
  const evForDay=d=>events.filter(ev=>{const t=new Date(ev.date);return t.getFullYear()===d.getFullYear()&&t.getMonth()===d.getMonth()&&t.getDate()===d.getDate();});
  const isToday=d=>d.toDateString()===today.toDateString();
  const prev=()=>setCur(c=>{const m=c.m===0?11:c.m-1;return{y:m===11?c.y-1:c.y,m};});
  const next=()=>setCur(c=>{const m=c.m===11?0:c.m+1;return{y:m===0?c.y+1:c.y,m};});
  return (
    <div className="d-cal">
      <div className="d-calhdr">
        <div className="d-caltitle">{mName}</div>
        <div className="d-calnav">
          <button className="d-calnbtn" onClick={prev}>‹</button>
          <button className="d-calnbtn" onClick={next}>›</button>
        </div>
      </div>
      <div className="d-calgrid">
        {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d=><div key={d} className="d-caldow">{d}</div>)}
        {days.map((cell,i)=>{
          const de=evForDay(cell.date);
          return (
            <div key={i} className={`d-calday${!cell.cur?' other':''}${isToday(cell.date)?' today':''}`}>
              <div className="d-daynum">{cell.date.getDate()}</div>
              {de.slice(0,3).map(ev=>(
                <div key={ev.id} className="d-evpill"
                  style={{background:`${COLORS[ev.color]?.hex||'#0a84ff'}22`,color:COLORS[ev.color]?.hex||'#0a84ff'}}
                  onClick={()=>onOpen(ev)}>{ev.title}</div>
              ))}
              {de.length>3&&<div style={{fontSize:'0.6rem',color:'var(--d-text3)'}}>+{de.length-3}</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default CalendarView;
