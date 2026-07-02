const express  = require("express");
const fetch    = require("node-fetch");
const app      = express();
const PORT     = process.env.PORT || 3000;

const GAS_URL  = "https://script.google.com/macros/s/AKfycbwIY2hq6skp0S6edZo34k3s_DUA2EE1YjXTB4seYl3ioEi-v3iRo-o5jfnfhRv_u5ZFnQ/exec";

// Allow all origins
app.use(function(req, res, next) {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  next();
});

app.get("/attendance", async function(req, res) {
  try {
    var id    = req.query.id    || "";
    var month = req.query.month || "";
    var year  = req.query.year  || "";

    var url = GAS_URL + "?id=" + id + "&month=" + month + "&year=" + year;
    var response = await fetch(url, { redirect: "follow" });
    var data     = await response.json();

    res.json(data);
  } catch(err) {
    res.status(500).json({ error: "Proxy error: " + err.message });
  }
});

app.get("/", function(req, res) {
  res.send("Attendance Proxy is running!");
});

app.listen(PORT, function() {
  console.log("Server running on port " + PORT);
});
