import { useState, useEffect } from "react";

function TrainAI() {
  const [shopName, setShopName] = useState("");
  const [info, setInfo] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const data = localStorage.getItem("shopInfo");
    if (data) {
      const parsed = JSON.parse(data);
      setShopName(parsed.shopName);
      setInfo(parsed.info);
    }
  }, []);

  function saveInfo() {
    localStorage.setItem(
      "shopInfo",
      JSON.stringify({ shopName, info })
    );
    setSaved(true);
  }

  return (
    <div className="panel">
      <h2>Train AI</h2>
      <p>Apni dukaan ki maloomat likho, AI sirf yehi jawab dega.</p>

      <label>Dukaan ka naam</label>
      <br />
      <input className="form-input"
        value={shopName}
        onChange={(e) => setShopName(e.target.value)}
        placeholder="Misal: Ahmed Mobile Shop"
      />

      <br />
      <br />

      <label>Products, prices aur maloomat</label>
      <br />
      <textarea className="form-input"
        rows="10"
        cols="50"
        value={info}
        onChange={(e) => setInfo(e.target.value)}
        placeholder={"Misal:\niPhone 15 - 280000 rupay\nSamsung A55 - 120000 rupay\nDukaan subah 10 se raat 10 tak khulti hai\nDelivery sirf Lahore mein hai"}
      />

      <br />
      <br />

<button className="new-btn" onClick={saveInfo}>Save karo</button>      

      {saved && <p>Save ho gaya ✅</p>}
    </div>
  );
}

export default TrainAI;