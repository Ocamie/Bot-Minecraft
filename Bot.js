const mineflayer = require("mineflayer");
const express = require("express");

// --- CONFIGURACIÓN DEL BOT ---
const botArgs = {
  host: "MedievalCraft-SMP.aternos.me",
  port: 23691,
  username: "Bienvenidos"
};

let bot;

function iniciarBot() {
  bot = mineflayer.createBot(botArgs);

  bot.on("spawn", () => {
    console.log("✅ Bot conectado con éxito");
  });

  // Anti-AFK
  setInterval(() => {
    if (bot.entity) {
      bot.setControlState("jump", true);
      setTimeout(() => bot.setControlState("jump", false), 500);
    }
  }, 60000);

  bot.on("end", () => {
    console.log("❌ Desconectado. Reintentando...");
    setTimeout(iniciarBot, 5000);
  });

  bot.on("error", (err) => {
    console.log("⚠️ Error:", err.message);
    if (err.code === 'ECONNREFUSED') {
        console.log("Aternos está apagado o bloqueó la IP.");
    }
  });
}

// --- SERVIDOR WEB PARA KOYEB ---
const app = express();
app.get("/", (req, res) => res.send("Bot Vivo"));
app.listen(process.env.PORT || 8080, () => {
  console.log("Servidor web listo");
  iniciarBot(); // Arranca el bot después de que la web esté lista
});