import { useState } from 'react';
import './Dashboard.css';

function Login({ onLogin, goSignup }) {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState('');

  function login() {
    if (email.trim() === '' || pass.trim() === '') {
      setError('Email aur password dono likho');
      return;
    }
    const users = JSON.parse(localStorage.getItem('users') || '[]');
const user = users.find((u) => u.email === email.trim());

if (!user) {
  setError('Is email se account nahi hai, pehle signup karo');
  return;
}
if (user.password !== pass) {
  setError('Password ghalat hai');
  return;
}

localStorage.setItem('loggedIn', 'yes');
localStorage.setItem('currentUser', user.email);
localStorage.setItem('shopName', user.shop);
onLogin();
  }

  return (
    <div style={{maxWidth:'420px', margin:'80px auto', padding:'0 16px'}}>
      <div className="panel">
        <h2>🤖 JawabAI</h2>
        <p style={{color:'#64748b'}}>Apni dukaan mein login karo</p>
        <label>Email</label>
        <input className="form-input" placeholder="dukaan@email.com"
          value={email} onChange={(e) => setEmail(e.target.value)} />
        <label>Password</label>
        <input className="form-input" type="password" placeholder="••••••••"
          value={pass} onChange={(e) => setPass(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && login()} />
        {error && <p style={{color:'#dc2626', fontWeight:'700'}}>{error}</p>}
        <button className="new-btn" onClick={login}>Login Karo</button>
     <p style={{ textAlign: 'center', marginTop: '14px' }}>
  Account nahi hai?{' '}
  <span onClick={goSignup} style={{ color: '#16a34a', cursor: 'pointer', fontWeight: '700' }}>
    Signup karo
  </span>
</p> 
</div>
    </div>
  );
}
export default Login;