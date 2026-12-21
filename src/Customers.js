import { useState } from 'react';
import './Dashboard.css';
function Customers() {
  const [list, setList] = useState(() => {
    const saved = localStorage.getItem('customers');
    return saved ? JSON.parse(saved) : [
      { name: 'Ahmed Raza', phone: '0300-1234567', orders: 5, tag: 'VIP' },
      { name: 'Fatima Khan', phone: '0321-7654321', orders: 3, tag: 'Regular' },
      { name: 'Usman Ali', phone: '0333-9876543', orders: 1, tag: 'Naya' },
    ];
  });
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  function add() {
    if (name.trim() === '' || phone.trim() === '') return;
    const newList = [...list, { name: name, phone: phone, orders: 0, tag: 'Naya' }];
    setList(newList);
    localStorage.setItem('customers', JSON.stringify(newList));
    setName('');
    setPhone('');
  }

  return (
    <div className="panel">
      <h2>Customers 👥</h2>
      {list.map((c, i) => (
        <div className="chat-row" key={i}>
          <div className="avatar">{c.name[0]}</div>
          <div>
            <strong>{c.name}</strong>
            <p>{c.phone} · {c.orders} orders</p>
          </div>
          <span className="status-pill">{c.tag}</span>
        </div>
      ))}
      <h3 style={{marginTop:'24px'}}>Naya Customer Joro</h3>
      <input className="form-input" placeholder="Naam likho"
        value={name} onChange={(e) => setName(e.target.value)} />
      <input className="form-input" placeholder="Mobile number likho"
        value={phone} onChange={(e) => setPhone(e.target.value)} />
      <button className="new-btn" onClick={add}>+ Customer Joro</button>
    </div>
  );
}
export default Customers;