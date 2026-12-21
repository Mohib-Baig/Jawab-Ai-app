import { useState } from 'react';

function LiveChats() {
  const [open, setOpen] = useState(null);
  const [draft, setDraft] = useState('');
  const [sent, setSent] = useState({});

  const chats = [
    { name: 'Ahmed Raza', msg: 'Bhai price kya hai?', time: '2 min',
      reply: 'Assalam o Alaikum! Price Rs 2,499 hai, delivery free hai 😊' },
    { name: 'Fatima Khan', msg: 'Delivery kitne din mein hogi?', time: '15 min',
      reply: 'Delivery 2 se 3 din mein ho jati hai, Cash on Delivery bhi hai.' },
    { name: 'Usman Ali', msg: 'Order confirm kar dein', time: '1 ghanta',
      reply: 'Ji bilkul, aap ka order confirm ho gaya hai ✅' },
  ];

  function send() {
    if (draft.trim() === '') return;
    const old = sent[open] || [];
    setSent({ ...sent, [open]: [...old, draft] });
    setDraft('');
  }

  if (open !== null) {
    const c = chats[open];
    return (
      <div className="panel">
        <button className="new-btn" onClick={() => setOpen(null)}>← Wapis</button>
        <h2>{c.name}</h2>
        <div className="bubble customer-bubble">{c.msg}</div>
        <div className="bubble ai-bubble">{c.reply}</div>
        {(sent[open] || []).map((m, i) => (
          <div className="bubble ai-bubble" key={i}>{m}</div>
        ))}
        <input className="form-input" placeholder="Jawab likho..."
          value={draft} onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && send()} />
        <button className="new-btn" onClick={send}>Bhejo ➤</button>
      </div>
    );
  }

  return (
    <div className="panel">
      <h2>Live Chats 💬</h2>
      {chats.map((c, i) => (
        <div className="chat-row" key={i} onClick={() => setOpen(i)} style={{cursor:'pointer'}}>
          <div className="avatar">{c.name[0]}</div>
          <div>
            <strong>{c.name}</strong>
            <p>{c.msg}</p>
          </div>
          <span className="chat-time">{c.time}</span>
        </div>
      ))}
    </div>
  );
}
export default LiveChats;