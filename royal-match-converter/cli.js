const fs = require("fs");
const path = require("path");
const { convert, formatNumber } = require("./converter");

const data = JSON.parse(
  fs.readFileSync(path.join(__dirname, "currencies.json"), "utf-8")
);
const currencies = data.currencies;

const [amountArg, fromId, toId] = process.argv.slice(2);

if (!amountArg || !fromId || !toId) {
  console.log("Использование: node cli.js <сумма> <из> <в>");
  console.log("Доступные валюты:");
  currencies.forEach(c => console.log(`  ${c.id.padEnd(11)} ${c.icon} ${c.nameRu}`));
  process.exit(0);
}

try {
  const result = convert(Number(amountArg), fromId, toId, currencies);
  const from = currencies.find(c => c.id === fromId);
  const to = currencies.find(c => c.id === toId);
  console.log(`${amountArg} ${from.icon} ${from.nameRu} = ${formatNumber(result)} ${to.icon} ${to.nameRu}`);
} catch (err) {
  console.error("Ошибка:", err.message);
  process.exit(1);
}
