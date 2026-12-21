import { useState } from 'react';

function Settings() {
  const [name, setName] = useState(localStorage.getItem('bizName') || 'Meri Dukaan');
  const [phone, setPhone] = useState(localStorage.getItem('bizPhone') || '0300-1234567');
  const [tone, setTone] = useState(localStorage.getItem('bizTone') || 'Dostana aur polite');
  const [hours, setHours] = useState(localStorage.getItem('bizHours') || '');
const [autoReply, setAutoReply] = useState(localStorage.getItem('autoReply') !== 'off');
  const [saved, setSaved] = useState(false);
  function save() {
    localStorage.setItem('bizName', name);
    localStorage.setItem('bizPhone', phone);
    localStorage.setItem('bizTone', tone);
    localStorage.setItem('bizHours', hours);
localStorage.setItem('autoReply', autoReply ? 'on' : 'off');
    setSaved(true);
  }
  return (
    <div className="panel">
      <h2>Settings ⚙️</h2>
      <label>Business ka naam</label>
      <input className="form-input" value={name} onChange={(e) => setName(e.target.value)} />
      <label>WhatsApp number</label>
      <input className="form-input" value={phone} onChange={(e) => setPhone(e.target.value)} />
      <label>AI ka lehja</label>
      <input className="form-input" value={tone} onChange={(e) => setTone(e.target.value)} />
      <label>Dukaan ke auqaat</label>
<input className="form-input" value={hours} onChange={(e) => setHours(e.target.value)} placeholder="Subah 9 se raat 10" />
<label>Auto-reply</label>
<select className="form-input" value={autoReply ? 'on' : 'off'} onChange={(e) => setAutoReply(e.target.value === 'on')}>
  <option value="on">On</option>
  <option value="off">Off</option>
</select>
      <button className="new-btn" onClick={save}>Save Karo</button>
      {saved && <p style={{color:'#15803d', fontWeight:'700', marginTop:'14px'}}>✅ Save ho gaya!</p>}
    </div>
  );
}
export default Settings;