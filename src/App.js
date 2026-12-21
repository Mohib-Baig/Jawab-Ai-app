import { useState } from 'react';
import './App.css';
import Dashboard from './Dashboard';
import Login from './Login';
import Signup from './Signup';
function App() {
  const [page, setPage] = useState("login");
  const [loggedIn, setLoggedIn] = useState(localStorage.getItem('loggedIn') === 'yes');
  if (!loggedIn) {
  if (page === "signup") {
    return <Signup onSignup={() => setLoggedIn(true)} goLogin={() => setPage("login")} />;
  }
  return <Login onLogin={() => setLoggedIn(true)} goSignup={() => setPage("signup")} />;
}
  return <Dashboard onLogout={() => setLoggedIn(false)} />;
}
export default App;