// Simple user authentication system with localStorage
const USERS_KEY = 'evently-users';
const CURRENT_USER_KEY = 'evently-current-user';

export const getUsers = () => {
  const users = localStorage.getItem(USERS_KEY);
  return users ? JSON.parse(users) : [];
};

export const saveUsers = (users) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const registerUser = (email, password, name) => {
  const users = getUsers();
  
  if (users.find(u => u.email === email)) {
    throw new Error('User already exists');
  }
  
  const newUser = {
    id: Date.now(),
    email,
    password, // In production, this should be hashed
    name: name || email.split('@')[0].replace(/\./g,' ').replace(/\b\w/g,c=>c.toUpperCase()),
    createdAt: new Date().toISOString()
  };
  
  users.push(newUser);
  saveUsers(users);
  return newUser;
};

export const loginUser = (email, password) => {
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);
  
  if (!user) {
    throw new Error('Invalid email or password');
  }
  
  const userSession = { id: user.id, email: user.email, name: user.name };
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userSession));
  return userSession;
};

export const getCurrentUser = () => {
  const user = localStorage.getItem(CURRENT_USER_KEY);
  return user ? JSON.parse(user) : null;
};

export const logoutUser = () => {
  localStorage.removeItem(CURRENT_USER_KEY);
};

export const isAuthenticated = () => {
  return getCurrentUser() !== null;
};
