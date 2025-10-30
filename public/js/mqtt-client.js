// mqtt.js
const mqtt = require("mqtt");

// Ganti sesuai broker kamu
const host = "31.97.109.174:1883"; // contoh broker publik
const username = "mhs1"; // isi dari dashboard MQTT kamu
const password = "mhs123"; // isi dari dashboard MQTT kamu

// Opsi koneksi
const options = {
//   clientId: "express_mqtt_" + Math.random().toString(16).substr(2, 8),
  username: username,
  password: password,
  clean: true,
  connectTimeout: 4000,
  reconnectPeriod: 1000,
};

// Koneksi ke broker
const client = mqtt.connect(host, options);

// Event koneksi berhasil
client.on("connect", () => {
  console.log("✅ Connected to MQTT broker");
  client.subscribe("sensor/temperature", (err) => {
    if (!err) console.log("📡 Subscribed to topic: sensor/temperature");
  });
});

// Event saat ada pesan masuk
client.on("message", (topic, message) => {
  console.log(`📥 Message received on ${topic}: ${message.toString()}`);
});

// Event error
client.on("error", (err) => {
  console.error("❌ MQTT error:", err);
});

module.exports = client;
