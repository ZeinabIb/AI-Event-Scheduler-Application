import { useEffect } from 'react';

function Toast({ msg, onDone }) {
  useEffect(()=>{ const t=setTimeout(onDone,2800); return()=>clearTimeout(t); },[]);
  return <div className="d-toast">{msg}</div>;
}

export default Toast;
