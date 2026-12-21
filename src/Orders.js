import { useState } from 'react';
import './Dashboard.css';

function Orders() {
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('orders');
    return saved ? JSON.parse(saved) : [
      { id: 1, customer: 'Ahmed Raza', product: 'Shoes', amount: 4500, status: 'Pending' },
      { id: 2, customer: 'Fatima Khan', product: 'Handbag', amount: 6200, status: 'Shipped' },
    ];
  });
  const [customer, setCustomer] = useState('');
  const [product, setProduct] = useState('');
  const [amount, setAmount] = useState('');

  function save(list) {
    setOrders(list);
    localStorage.setItem('orders', JSON.stringify(list));
  }

  function addOrder() {
    if (!customer.trim() || !product.trim() || !amount) {
      alert('Customer, product aur amount teeno likho');
      return;
    }
    save([...orders, {
      id: Date.now(),
      customer: customer,
      product: product,
      amount: Number(amount),
      status: 'Pending'
    }]);
    setCustomer('');
    setProduct('');
    setAmount('');
  }

  function changeStatus(id, status) {
    save(orders.map((o) => o.id === id ? { ...o, status: status } : o));
  }

  function deleteOrder(id) {
    save(orders.filter((o) => o.id !== id));
  }

  return (
    <div>
      <h2>📦 Orders</h2>
      <p style={{color:'#64748b'}}>Naya order joro aur status badlo.</p>

      <div className="panel" style={{marginTop:'20px'}}>
        <h3>Naya Order</h3>
        <input className="form-input" placeholder="Customer ka naam"
          value={customer} onChange={(e) => setCustomer(e.target.value)} />
        <input className="form-input" placeholder="Product, masalan Shoes"
          value={product} onChange={(e) => setProduct(e.target.value)} />
        <input className="form-input" type="number" placeholder="Amount, masalan 4500"
          value={amount} onChange={(e) => setAmount(e.target.value)} />
        <button className="new-btn" onClick={addOrder}>+ Order Joro</button>
      </div>

      <div className="panel" style={{marginTop:'20px'}}>
        <h3>Saare Orders ({orders.length})</h3>
        {orders.map((o) => (
          <div key={o.id} style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'14px 0', borderBottom:'1px solid #e5e7eb'}}>
            <div>
              <strong>{o.customer}</strong>
              <p style={{color:'#64748b', margin:'4px 0'}}>{o.product} · Rs {o.amount.toLocaleString()}</p>
            </div>
            <div style={{display:'flex', gap:'8px'}}>
              <select value={o.status} onChange
              ={(e) => changeStatus(o.id, e.target.value)} style={{ padding: '10px', borderRadius: '10px', border: '1px solid #ddd' }}>
<option>Pending</option>
<option>Confirm</option>
<option>Shipped</option>
<option>Delivered</option>
</select>
              <button onClick={() => deleteOrder(o.id)}
                style={{border:0, background:'#fee2e2', color:'#dc2626', padding:'10px 14px', borderRadius:'10px', cursor:'pointer', fontWeight:'700'}}>
                Delete
              </button>
            </div>
          </div>
        ))}
        {orders.length === 0 && <p style={{color:'#64748b'}}>Abhi koi order nahi.</p>}
      </div>
    </div>
  );
}
export default Orders;