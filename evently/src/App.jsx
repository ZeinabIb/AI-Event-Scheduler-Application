import { useState, useEffect } from 'react';
import { ThemeProvider, useTheme } from './context/ThemeContext.jsx';
import SignIn from './components/SignIn.jsx';
import Dashboard from './components/Dashboard.jsx';

function AppContent() {
  const [user,setUser] = useState(null);
  const { theme } = useTheme();
  
  useEffect(()=>{ 
    const mode = user ? 'app-mode' : 'signin-mode';
    document.body.className = theme === 'dark' ? mode : `${mode}-light`;
  },[user, theme]);
  
  return user ? <Dashboard user={user} onLogout={()=>setUser(null)}/> : <SignIn onLogin={setUser}/>;
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
