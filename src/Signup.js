import { useState } from "react";

function Signup({ onSignup, goLogin }) {
  const [name, setName] = useState("");
  const [shop, setShop] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSignup() {
    if (!name || !shop || !email || !password) {
      setError("Saari cheezein bharo");
      return;
    }
    if (password.length < 6) {
      setError("Password kam se kam 6 harf ka ho");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const pehleSeHai = users.find((u) => u.email === email);
    if (pehleSeHai) {
      setError("Is email se account pehle se hai, login karo");
      return;
    }

    const nayaUser = { name, shop, email, password };
    users.push(nayaUser);
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("shopName", shop);
    localStorage.setItem("currentUser", email);

    onSignup();
  }

  const inputStyle = {
    width: "100%",
    padding: "12px",
    marginBottom: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    boxSizing: "border-box",
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", background: "#f0f2f5" }}>
      <div style={{ background: "white", padding: "30px", borderRadius: "12px", width: "320px" }}>
        <h2 style={{ textAlign: "center" }}>Account Banao</h2>

        {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}

        <input style={inputStyle} placeholder="Tumhara naam" value={name} onChange={(e) => setName(e.target.value)} />
        <input style={inputStyle} placeholder="Dukaan ka naam" value={shop} onChange={(e) => setShop(e.target.value)} />
        <input style={inputStyle} placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input style={inputStyle} type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />

        <button onClick={handleSignup} style={{ width: "100%", padding: "12px", background: "#25D366", color: "white", border: "none", borderRadius: "8px", cursor: "pointer" }}>
          Account Banao
        </button>

        <p style={{ textAlign: "center" }}>
          Account pehle se hai?{" "}
          <span onClick={goLogin} style={{ color: "#25D366", cursor: "pointer" }}>Login karo</span>
        </p>
      </div>
    </div>
  );
}

export default Signup;