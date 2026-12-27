const socket = new WebSocket('ws://localhost:8080');
const status = document.getElementById('status');
const prices = document.getElementById('prices');

socket.onopen = () => {
  status.textContent = 'Подключено';
};

socket.onclose = () => {
  status.textContent = 'Соединение закрыто';
};
socket.onmessage = (event) => {
  const { symbol, price } = JSON.parse(event.data);
  let row = document.getElementById(symbol);

  if (!row) {
    row = document.createElement('div');
    row.id = symbol;
    row.className = 'price';
    prices.appendChild(row);
  }

  row.textContent = `${symbol}: ${Number(price).toFixed(2)} USDT`;
};