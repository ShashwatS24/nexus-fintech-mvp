let yellow = 0;
let green = 0;
let coins = 0;

let trustScore = 50;

let history = [];

const CONVERSION = 10; // 10 coins = ₹1

function updateScore(value) {
  trustScore = parseInt(value);
  document.getElementById("scoreValue").innerText = value;
}

function getSplitRatio(score) {
  if (score < 30) return [0.98, 0.02];
  if (score < 60) return [0.95, 0.05];
  if (score < 80) return [0.90, 0.10];
  return [0.80, 0.20];
}

function addToHistory(text) {
  history.unshift(text);
  if (history.length > 10) history.pop();

  let list = document.getElementById("history");
  list.innerHTML = "";

  history.forEach(item => {
    let li = document.createElement("li");
    li.innerText = item;
    list.appendChild(li);
  });
}

function makePayment() {
  let amount = parseFloat(document.getElementById("amount").value);

  if (!amount || amount <= 0) {
    alert("Enter valid amount");
    return;
  }

  let [yRatio, gRatio] = getSplitRatio(trustScore);

  let newYellow = Math.floor(amount * yRatio);
  let newGreen = Math.floor(amount * gRatio);

  coins += amount;
  yellow += newYellow;
  green += newGreen;

  addToHistory(`🧾 ₹${amount} → 🟡 ${newYellow} | 🟢 ${newGreen}`);

  document.getElementById("amount").value = "";

  updateUI();
}

function paymentSuccess() {
  green += yellow;
  yellow = 0;

  // ✅ Trust increases
  trustScore = Math.min(100, trustScore + 5);
  document.getElementById("trustScore").value = trustScore;
  updateScore(trustScore);

  addToHistory("✅ Settlement Success (Trust +5)");

  updateUI();
}

function paymentFail() {
  yellow = 0;

  // ❌ Trust decreases
  trustScore = Math.max(0, trustScore - 20);
  document.getElementById("trustScore").value = trustScore;
  updateScore(trustScore);

  addToHistory("❌ Payment Failed (Trust -10)");

  updateUI();
}

function useYellow() {
  let rupees = parseFloat(document.getElementById("yellowInput").value);

  if (!rupees || rupees <= 0) return alert("Enter valid amount");

  let needed = rupees * CONVERSION;

  if (needed > yellow) return alert("Exceeds Yellow balance");

  yellow -= needed;

  addToHistory(`🟡 Used ₹${rupees}`);

  document.getElementById("yellowInput").value = "";

  updateUI();
}

function useGreen() {
  let rupees = parseFloat(document.getElementById("greenInput").value);

  if (!rupees || rupees <= 0) return alert("Enter valid amount");

  let needed = rupees * CONVERSION;

  if (needed > green) return alert("Exceeds Green balance");

  green -= needed;

  addToHistory(`🟢 Used ₹${rupees}`);

  document.getElementById("greenInput").value = "";

  updateUI();
}

function updateUI() {
  document.getElementById("coins").innerText = coins;
  document.getElementById("yellow").innerText = yellow;
  document.getElementById("green").innerText = green;

  document.getElementById("yellowRupee").innerText = Math.floor(yellow / CONVERSION);
  document.getElementById("greenRupee").innerText = Math.floor(green / CONVERSION);

  // 🔥 Liquidity Exposure (KEY FEATURE)
  let exposure = Math.floor(green / CONVERSION);
  let exposureElement = document.getElementById("exposure");
  if (exposureElement) {
    exposureElement.innerText = exposure;
  }
}