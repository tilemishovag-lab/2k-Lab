function convert(amount, fromId, toId, currencies) {
  const from = currencies.find(c => c.id === fromId);
  const to = currencies.find(c => c.id === toId);

  if (!from || !to) {
    throw new Error("Неизвестная валюта: " + (!from ? fromId : toId));
  }
  if (typeof amount !== "number" || isNaN(amount) || amount < 0) {
    throw new Error("Сумма должна быть неотрицательным числом");
  }

  const coins = amount * from.valueInCoins;
  return coins / to.valueInCoins;
}
function formatNumber(n) {
  return Number(n.toFixed(2)).toString();
}
if (typeof module !== "undefined") {
  module.exports = { convert, formatNumber };
}
