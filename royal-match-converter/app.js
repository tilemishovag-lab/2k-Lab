const amountInput = document.getElementById("amount");
const fromSelect = document.getElementById("from");
const toSelect = document.getElementById("to");
const swapBtn = document.getElementById("swap");
const resultBox = document.getElementById("result");
const errorBox = document.getElementById("error");
const ratesTable = document.getElementById("rates");

let currencies = [];

async function loadCurrencies() {
  try {
    const response = await fetch("currencies.json");
    const data = await response.json();
    currencies = data.currencies;
    fillSelects();
    fillRatesTable();
    update();
  } catch (err) {
    errorBox.textContent =
      "Не удалось загрузить currencies.json. Откройте страницу через Live Server.";
  }
}

function fillSelects() {
  currencies.forEach(c => {
    const label = `${c.icon} ${c.nameRu}`;
    fromSelect.add(new Option(label, c.id));
    toSelect.add(new Option(label, c.id));
  });
  fromSelect.value = "usd";
  toSelect.value = "coin";
}

function fillRatesTable() {
  ratesTable.innerHTML = currencies
    .map(c => `<tr><td>${c.icon} ${c.nameRu}</td><td>${c.valueInCoins} 🪙</td></tr>`)
    .join("");
}

function update() {
  errorBox.textContent = "";
  try {
    const amount = Number(amountInput.value);
    const result = convert(amount, fromSelect.value, toSelect.value, currencies);
    const from = currencies.find(c => c.id === fromSelect.value);
    const to = currencies.find(c => c.id === toSelect.value);
    resultBox.textContent =
      `${amount} ${from.icon} = ${formatNumber(result)} ${to.icon} ${to.nameRu}`;
  } catch (err) {
    resultBox.textContent = "—";
    errorBox.textContent = err.message;
  }
}

swapBtn.addEventListener("click", () => {
  [fromSelect.value, toSelect.value] = [toSelect.value, fromSelect.value];
  update();
});
amountInput.addEventListener("input", update);
fromSelect.addEventListener("change", update);
toSelect.addEventListener("change", update);

loadCurrencies();
