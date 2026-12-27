import WebSocket, { WebSocketServer } from 'ws';

const wss = new WebSocketServer({ port: 8080 });

console.log('WebSocket-сервер запущен на порту 8080');
const binance = new WebSocket(
  'wss://stream.binance.com:9443/stream?streams=btcusdt@aggTrade/ethusdt@aggTrade'
);

binance.on('open', () => {
  console.log('Подключение к Binance установлено');
});

binance.on('error', (error) => {
  console.error('Ошибка Binance:', error.message);
});
binance.on('message', (message) => {
  const { data } = JSON.parse(message.toString());
  if (!data || !data.s || !data.p) return;

  const quote = JSON.stringify({
    symbol: data.s,
    price: data.p
  });

  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(quote);
    }
  });
});

binance.on('close', () => {
  console.log('Соединение с Binance закрыто');
});

wss.on('connection', (client) => {
  console.log('Клиент подключился');
  client.on('close', () => {
    console.log('Клиент отключился');
  });
});