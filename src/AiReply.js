import { useState } from 'react';
import './Aireply.css';

function AiReply() {
  const [message, setMessage] = useState('');
  const [reply, setReply] = useState('');
  const [loading, setLoading] = useState(false);

  const generateReply = async () => {
    if (!message.trim()) return alert('Pehle customer ka message likho');
    setLoading(true);
    setReply('');
    const products = JSON.parse(localStorage.getItem('products') || '[]');
const productsText = products.map((p) => p.name + ' - Rs ' + p.price + ' - Stock ' + p.stock).join('\n');
const shop = { shopName: localStorage.getItem('shopName') || '',info: (localStorage.getItem('trainText') || '') + '\nProducts ki list:\n' + productsText  + '\nDukaan ke auqaat: ' + (localStorage.getItem('bizHours') || '') + '\nAI ka lehja: ' + (localStorage.getItem('bizTone') || '') + '\nWhatsApp number: ' + (localStorage.getItem('shopPhone') || '') ,  };
    try {
      const res = await fetch(
        'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=' +
          process.env.REACT_APP_GEMINI_API_KEY,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                   text: 'Tum ' + shop.shopName + ' ke madadgar ho. Dukaan ki maloomat ye hai: ' + shop.info + ' Customer ke message ka chhota, polite jawab Roman Urdu mein do. Sirf isi maloomat se jawab do, price khud se mat banao. Customer ka message: ' + message,
                  },
                ],
              },
            ],
              generationConfig: { maxOutputTokens: 2000, thinkingConfig: { thinkingLevel: 'minimal' } },
          }),
        });

      const data = await res.json();

      if (data.error) {
        setReply('Error: ' + data.error.message);
      } else {
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
        setReply(text?.replaceAll('**', '') || 'Jawab nahi ban saka, dobara koshish karo');
      }
    } catch (error) {
      setReply('Internet ya API mein masla hai, dobara koshish karo.');
    }

    setLoading(false);
  };

  return (
    <div className="panel">
      <h2>AI Reply</h2>
      <p>Customer ka message likho, AI jawab bana dega.</p>

      <textarea className="form-input"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Masalan: Bhai price kya hai aur delivery kitne din mein hogi?"
        rows="4"
      />

      <button className="new-btn" onClick={generateReply} disabled={loading}>
        {loading ? 'Jawab ban raha hai...' : 'Jawab Banao'}
      </button>

      {reply && (
        <div className="reply-box">
          <strong>AI ka jawab:</strong>
          <p>{reply}</p>
          <button onClick={() => navigator.clipboard.writeText(reply)}>
            Copy Karo
          </button>
        </div>
      )}
    </div>
  );
}

export default AiReply;