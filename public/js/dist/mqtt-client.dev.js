"use strict";

// mqtt.js
var mqtt = require("mqtt"); // Ganti sesuai broker kamu


var host = "31.97.109.174:1883"; // contoh broker publik

var username = "mhs1"; // isi dari dashboard MQTT kamu

var password = "mhs123"; // isi dari dashboard MQTT kamu
// Opsi koneksi

var options = {
  //   clientId: "express_mqtt_" + Math.random().toString(16).substr(2, 8),
  username: username,
  password: password,
  clean: true,
  connectTimeout: 4000,
  reconnectPeriod: 1000
}; // Koneksi ke broker

var client = mqtt.connect(host, options); // Event koneksi berhasil

client.on("connect", function () {
  console.log("✅ Connected to MQTT broker");
  client.subscribe("sensor/temperature", function (err) {
    if (!err) console.log("📡 Subscribed to topic: sensor/temperature");
  });
}); // Event saat ada pesan masuk

client.on("message", function (topic, message) {
  console.log("\uD83D\uDCE5 Message received on ".concat(topic, ": ").concat(message.toString()));
}); // Event error

client.on("error", function (err) {
  console.error("❌ MQTT error:", err);
});
module.exports = client;
//# sourceMappingURL=mqtt-client.dev.js.map
