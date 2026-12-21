import { useState, useEffect } from "react";

function Products() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("products") || "[]");
    setProducts(saved);
  }, []);

  function save(list) {
    setProducts(list);
    localStorage.setItem("products", JSON.stringify(list));
  }

  function addProduct() {
    if (!name || !price) return;
    const naya = {
      id: Date.now(),
      name,
      price: Number(price),
      stock: Number(stock) || 0,
    };
    save([...products, naya]);
    setName("");
    setPrice("");
    setStock("");
  }

  function deleteProduct(id) {
    save(products.filter((p) => p.id !== id));
  }

  const dikhneWale = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const inputStyle = {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    marginRight: "8px",
  };

  return (
    <div>
      <h2>Products</h2>
      <p>Yahan jo products daloge, AI unhi ki price bata kar jawab dega.</p>

      <div style={{ marginBottom: "16px" }}>
        <input style={inputStyle} placeholder="Product ka naam" value={name} onChange={(e) => setName(e.target.value)} />
        <input style={inputStyle} placeholder="Price" type="number" value={price} onChange={(e) => setPrice(e.target.value)} />
        <input style={inputStyle} placeholder="Stock" type="number" value={stock} onChange={(e) => setStock(e.target.value)} />
        <button onClick={addProduct} style={{ padding: "10px 18px", background: "#16a34a", color: "white", border: "none", borderRadius: "8px", cursor: "pointer" }}>
          Product Joro
        </button>
      </div>

      <input
        style={{ ...inputStyle, width: "100%", boxSizing: "border-box", marginBottom: "16px" }}
        placeholder="Product dhoondo..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {dikhneWale.length === 0 && <p>Abhi koi product nahi hai.</p>}

      {dikhneWale.map((p) => (
        <div key={p.id} style={{ background: "white", padding: "14px", borderRadius: "10px", marginBottom: "10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <strong>{p.name}</strong>
            <div>Rs {p.price.toLocaleString()} · Stock: {p.stock}</div>
          </div>
          <button onClick={() => deleteProduct(p.id)} style={{ background: "#fee2e2", color: "#b91c1c", border: "none", padding: "8px 14px", borderRadius: "8px", cursor: "pointer" }}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Products;