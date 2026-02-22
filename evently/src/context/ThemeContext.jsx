import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('evently-theme');
    return saved || 'dark';
  });

  useEffect(() => {
    localStorage.setItem('evently-theme', theme);
    document.body.className = theme === 'dark' 
      ? (document.body.className.includes('signin') ? 'signin-mode' : 'app-mode')
      : (document.body.className.includes('signin') ? 'signin-mode-light' : 'app-mode-light');
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
