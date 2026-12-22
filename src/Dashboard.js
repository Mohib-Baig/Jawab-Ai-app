import { useState, useEffect } from 'react'
import './Dashboard.css'
import AiReply from './AiReply'
import Customers from './Customers'
function Dashboard() {
  const [page, setPage] = useState('dashboard')
  const [replyTexts, setReplyTexts] = useState({})
  const [aiLoading, setAiLoading] = useState(false)
const [newName, setNewName] = useState('')
const [newMessage, setNewMessage] = useState('')
  const [shopName, setShopName] = useState(localStorage.getItem('shopName') || '')
  const [shopPhone, setShopPhone] = useState(localStorage.getItem('shopPhone') || '')
  const [shopHours, setShopHours] = useState(localStorage.getItem('shopHours') || '')
  const [aiTone, setAiTone] = useState(localStorage.getItem('aiTone') || 'Dostana')
  const [trainText, setTrainText] = useState(localStorage.getItem('trainText') || '')

  const [products, setProducts] = useState(() => {
    try { return JSON.parse(localStorage.getItem('products') || '[]') } catch { return [] }
  })
  const [productName, setProductName] = useState('')
  const [productPrice, setProductPrice] = useState('')

const [chats, setChats] = useState(() => { try { return JSON.parse(localStorage.getItem('chats')) || [
    { id: 1, name: 'Ahmed Raza', message: 'Price kya hai iski?', time: '2 min pehle', status: 'Tumhara jawab chahiye', replies: [] },
    { id: 2, name: 'Fatima Khan', message: 'Delivery Lahore mein kab hogi?', time: '15 min pehle', status: 'Tumhara jawab chahiye', replies: [] },
    { id: 3, name: 'Bilal Ahmed', message: 'Mujhe order karna hai', time: '1 ghanta pehle', status: 'Tumhara jawab chahiye', replies: [] },
  ] } catch { return [] } })
  useEffect(() => { localStorage.setItem('chats', JSON.stringify(chats)) }, [chats])
const [orders, setOrders] = useState(() => { try { return JSON.parse(localStorage.getItem('orders')) || [] } catch { return [] } }); const [orderName, setOrderName] = useState(''); const [orderAddress, setOrderAddress] = useState(''); const [orderSize, setOrderSize] = useState(''); const [orderPhone, setOrderPhone] = useState('')
useEffect(() => { localStorage.setItem('orders', JSON.stringify(orders)) }, [orders])
function addOrder() { if (!orderName.trim() || !orderAddress.trim()) return; setOrders(prev => [{ id: Date.now(), name: orderName, address: orderAddress, size: orderSize, phone: orderPhone, status: 'Naya Order' }, ...prev]); setOrderName(''); setOrderAddress(''); setOrderSize(''); setOrderPhone('') }
function deleteOrder(id) { setOrders(prev => prev.filter(o => o.id !== id)) }
  const stats = [
    { title: 'Aaj Ke Messages', value: String(chats.length), change: 'kul chats' },
{ title: 'AI Ne Jawab Diye', value: String(chats.filter(c => c.replies && c.replies.length > 0).length), change: 'khudkaar jawab' },
    { title: 'Naye Customers', value: String(chats.length), change: 'chat karne wale' },
{ title: 'Aaj Ke Orders', value: String(orders.length), change: 'kul orders' },
  ]
  function goTo(e, pageName) {
    e.preventDefault()
    setPage(pageName)
  }

  function setReply(id, text) {
    setReplyTexts(prev => ({ ...prev, [id]: text }))
  }

  function sendReply(chat) {
    const text = (replyTexts[chat.id] || '').trim()
    if (!text) return
    setChats(prev => prev.map(c =>
      c.id === chat.id
        ? { ...c, replies: [...c.replies, text], status: 'AI ne jawab diya' }
        : c
    ))
    setReply(chat.id, '')
  }
  function addChat() {
  if (!newMessage.trim()) return
  const newChat = { id: Date.now(), name: newName.trim() || 'Test Customer', message: newMessage, time: 'Abhi', status: 'AI jawab bana raha hai', replies: [] }
  setChats(prev => [newChat, ...prev])
  setNewName('')
  setNewMessage('')
  generateAiReply(newChat)
}
  async function generateAiReply(chat) {
    setAiLoading(true)
    setReply(chat.id, 'AI jawab bana raha hai...')
    try {
      const productsText = products.map(p => p.name + ' - Rs ' + p.price).join(', ')
      const prompt = `Tum ${localStorage.getItem('shopName') || 'dukaan'} ke customer support assistant ho. Lehja: ${localStorage.getItem('aiTone') || 'Dostana'}.
Dukaan ki maloomat: ${localStorage.getItem('trainText') || ''}
Products: ${productsText}
WhatsApp number: ${localStorage.getItem('shopPhone') || ''}
Auqaat: ${localStorage.getItem('shopHours') || ''}
Customer ka message: "${chat.message}"
Sirf jawab likho, mukhtasar aur dostana, zyada se zyada 2-3 chhoti lines. WhatsApp number aur auqaat sirf tab batao jab customer order, rabta ya timing ki baat kare, warna in ka zikr bilkul mat karo. Har jawab mein dukaan ka taaruf bhi mat do. Jo maloomat na ho wo khud se mat banao.`
          let data = null
    for (let koshish = 0; koshish < 3; koshish++) {
      const res = await fetch(
        'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=' +
        process.env.REACT_APP_GEMINI_API_KEY,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { maxOutputTokens: 2000, thinkingConfig: { thinkingLevel: 'minimal' } },
          }),
        }
      )
      data = await res.json()
      if (data.candidates) break
      await new Promise(r => setTimeout(r, 2000))
    }
    const aiText = data.candidates ? data.candidates[0].content.parts.map(p => p.text || '').join('').replaceAll('**', '') : 'Maazrat, abhi jawab nahi de pa raha. Thodi der baad dobara message karein, shukriya!'
setChats(prev => prev.map(c =>
  c.id === chat.id
    ? { ...c, replies: [...c.replies, aiText], status: 'AI ne jawab diya' }
    : c
))
setReply(chat.id, '')
    } catch (e) {
      setReply(chat.id, 'Error: ' + e.message)
    }
    setAiLoading(false)
  }

  function saveSettings() {
    localStorage.setItem('shopName', shopName)
    localStorage.setItem('shopPhone', shopPhone)
    localStorage.setItem('shopHours', shopHours)
    localStorage.setItem('aiTone', aiTone)
    alert('Settings save ho gayin')
  }

  function saveTrain() {
    localStorage.setItem('trainText', trainText)
    alert('Train AI save ho gaya')
  }

  function addProduct() {
    if (!productName.trim() || !productPrice.trim()) return
    const updated = [...products, { name: productName, price: productPrice }]
    setProducts(updated)
    localStorage.setItem('products', JSON.stringify(updated))
    setProductName('')
    setProductPrice('')
  }

  function deleteProduct(index) {
    const updated = products.filter((_, i) => i !== index)
    setProducts(updated)
    localStorage.setItem('products', JSON.stringify(updated))
  }

const inputStyle = { width: "100%", maxWidth: "480px", padding: "12px", margin: "5px 0 14px", border: "1px solid #64748b", borderRadius: "10px", boxSizing: "border-box" }
  const btnStyle = { border: 0, background: '#22c55e', color: 'white', padding: '12px 22px', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer' }

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h1 className="logo">Jawab<span>AI</span></h1>
        <nav>
          <a href="#" onClick={e => goTo(e, 'dashboard')} className={page === 'dashboard' ? 'active' : ''}>Dashboard</a>
          <a href="#" onClick={e => goTo(e, 'ai')} className={page === 'ai' ? 'active' : ''}>AI Reply</a>
          <a href="#" onClick={e => goTo(e, 'chats')} className={page === 'chats' ? 'active' : ''}>Live Chats</a>

          <a href="#" onClick={e => goTo(e, 'orders')} className={page === 'orders' ? 'active' : ''}>Orders</a>  
          <a href="#" onClick={e => goTo(e, 'customers')} className={page === 'customers' ? 'active' : ''}>Customers</a>
          <a href="#" onClick={e => goTo(e, 'train')} className={page === 'train' ? 'active' : ''}>Train AI</a>
          <a href="#" onClick={e => goTo(e, 'settings')} className={page === 'settings' ? 'active' : ''}>Settings</a>
        </nav>
        <div className="plan-box">
          <p>Pro Plan</p>
          <strong>1,240 / 2,000</strong>
          <span>messages istemal hue</span>
        </div>
      </aside>

      <main className="main">
        {page === 'ai' && <AiReply />}
        {page === 'orders' && (
        <section className="panel">
    <h2 style={{ marginBottom: '18px' }}>Orders</h2>
    <input style={inputStyle} placeholder="Customer ka naam" value={orderName} onChange={e => setOrderName(e.target.value)} />
    <input style={inputStyle} placeholder="Address" value={orderAddress} onChange={e => setOrderAddress(e.target.value)} />
    <input style={inputStyle} placeholder="Size, masalan 43" value={orderSize} onChange={e => setOrderSize(e.target.value)} />
    <input style={inputStyle} placeholder="WhatsApp number" value={orderPhone} onChange={e => setOrderPhone(e.target.value)} />
    <button style={btnStyle} onClick={addOrder}>+ Order Joro</button>
    {orders.map(o => (
      <div key={o.id} style={{ border: '1px solid #e5e7eb', borderRadius: '14px', padding: '16px', marginTop: '14px' }}>
        <strong>{o.name}</strong>
        <span style={{ color: '#16a34a', marginLeft: '10px', fontSize: '13px' }}>{o.status}</span>
        <button onClick={() => deleteOrder(o.id)} style={{ float: 'right', border: 0, background: 'none', color: '#dc2626', cursor: 'pointer' }}>Delete</button>
        <select value={o.status} onChange={(e) => setOrders(orders.map(x => x.id === o.id ? { ...x, status: e.target.value } : x))} style={{ float: 'right', marginRight: '12px', padding: '4px', borderRadius: '8px', border: '1px solid #ddd' }}>
<option>Naya Order</option>
<option>Confirm</option>
<option>Shipped</option>
<option>Delivered</option>
</select>
        <p style={{ margin: '8px 0' }}>{o.address}</p>
        <p style={{ margin: 0, color: '#64748b' }}>Size: {o.size} | Phone: {o.phone}</p>
      </div>
    ))}
  </section>
  )}

        {page === 'dashboard' && (
          <>
            <header className="topbar">
              <div>
                <h2>Assalam-o-Alaikum 👋</h2>
                <p>Aaj tumhari dukaan par kya ho raha hai, ye raha khulasa.</p>
              </div>
            <button className="add-btn" onClick={() => setPage('settings')}>+ WhatsApp Joro</button>
            </header>

            <section className="stats-grid">
              {stats.map(item => (
                <div className="stat-card" key={item.title}>
                  <p>{item.title}</p>
                  <h3>{item.value}</h3>
                  <span>{item.change}</span>
                </div>
              ))}
            </section>

            <section className="panel">
              <div className="panel-head">
                <h3>Haal Ki Chats</h3>
                <button onClick={() => setPage('chats')}>Sab Dekho</button>
              </div>
              {chats.map(chat => (
                <div className="chat-row" key={chat.id}>
                  <div className="avatar">{chat.name[0]}</div>
                  <div className="chat-info">
                    <strong>{chat.name}</strong>
                    <p>{chat.message}</p>
                  </div>
                  <div className="chat-meta">
                    <span>{chat.time}</span>
                    <small className={chat.status.includes('Tumhara') ? 'pending' : 'done'}>{chat.status}</small>
                  </div>
                </div>
              ))}
            </section>
          </>
        )}

        {page === 'chats' && (
          <section className="panel">
            <h2 style={{ marginBottom: '18px' }}>Live Chats</h2>
<div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
  <input style={{ flex: 1, padding: '12px', border: '1px solid #64748b', borderRadius: '10px' }} placeholder="Customer ka naam" value={newName} onChange={e => setNewName(e.target.value)} />
  <input style={{ flex: 2, padding: '12px', border: '1px solid #64748b', borderRadius: '10px' }} placeholder="Customer ka message likho..." value={newMessage} onChange={e => setNewMessage(e.target.value)} />
  <button style={btnStyle} onClick={addChat}>+ Chat Joro</button>
</div>
            {chats.map(chat => (
              <div key={chat.id} style={{ border: '1px solid #e5e7eb', borderRadius: '14px', padding: '16px', marginBottom: '14px' }}>
                <strong>{chat.name}</strong>
                <span style={{ color: '#94a3b8', marginLeft: '10px', fontSize: '13px' }}>{chat.time}</span>
                <p style={{ margin: '8px 0' }}>{chat.message}</p>
                {chat.replies.map((r, i) => (
                  <p key={i} style={{ background: '#f0fdf4', padding: '10px 12px', borderRadius: '10px', margin: '6px 0' }}>{r}</p>
                ))}
                <div style={{ display: 'flex', gap: '8px', marginTop: '10px', flexWrap: 'wrap' }}>
                  <button style={{ ...btnStyle, background: '#7c3aed' }} onClick={() => generateAiReply(chat)} disabled={aiLoading}>
                    {aiLoading ? '...' : '✨ AI'}
                  </button>
                  <button style={btnStyle} onClick={() => sendReply(chat)}>Send</button>
                  <input style={{ ...inputStyle, flex: 1, minWidth: '200px' }} placeholder="Jawab yahan aayega..." value={replyTexts[chat.id] || ''} onChange={(e) => setReply(chat.id, e.target.value)} />
                </div>
              </div>
            ))}
          </section>
        )}
        {page === 'customers' && <Customers />}
        {page === 'train' && (
          <section className="panel">
            <h2 style={{ marginBottom: '6px' }}>Train AI</h2>
            <p style={{ color: '#64748b', marginBottom: '16px' }}>Dukaan ki maloomat likho, AI isi se jawab dega.</p>
            <textarea
              style={{ ...inputStyle, minHeight: '140px' }}
              placeholder="Masalan: Hum shoes bechte hain, price 4500 hai, delivery 3 din mein, cash on delivery hai."
              value={trainText}
              onChange={e => setTrainText(e.target.value)}
            />
            <button style={btnStyle} onClick={saveTrain}>Save Karo</button>

            <h3 style={{ margin: '28px 0 10px' }}>Products</h3>
            <input style={inputStyle} placeholder="Product ka naam" value={productName} onChange={e => setProductName(e.target.value)} />
            <input style={inputStyle} placeholder="Price, masalan 4500" value={productPrice} onChange={e => setProductPrice(e.target.value)} />
            <button style={btnStyle} onClick={addProduct}>Product Joro</button>
            {products.map((p, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #f1f5f9' }}>
                <span>{p.name} - Rs {p.price}</span>
                <button onClick={() => deleteProduct(i)} style={{ border: 0, background: 'none', color: '#dc2626', cursor: 'pointer' }}>Delete</button>
              </div>
            ))}
          </section>
        )}

        {page === 'settings' && (
          <section className="panel">
            <h2 style={{ marginBottom: '18px' }}>Settings</h2>
            <label>Dukaan ka naam</label>
            <input style={inputStyle} value={shopName} onChange={e => setShopName(e.target.value)} placeholder="Masalan: Ahmed Shoes" />
            <label>WhatsApp number</label>
            <input style={inputStyle} value={shopPhone} onChange={e => setShopPhone(e.target.value)} placeholder="03xx-xxxxxxx" />
            <label>Dukaan ke auqaat</label>
            <input style={inputStyle} value={shopHours} onChange={e => setShopHours(e.target.value)} placeholder="Masalan: Subah 10 se raat 10" />
            <label>AI ka lehja</label>
            <select style={inputStyle} value={aiTone} onChange={e => setAiTone(e.target.value)}>
              <option>Dostana</option>
              <option>Professional</option>
              <option>Mukhtasar</option>
            </select>
            <button style={btnStyle} onClick={saveSettings}>Save Karo</button>
          </section>
        )}
      </main>
    </div>
  )
}

export default Dashboard
