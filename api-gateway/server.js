const express = require('express');
const logger = require('morgan');
const {createProxyMiddleware} = require('http-proxy-middleware');

const app = express();
const PORT = process.env.PORT || 9001;

const INVENTORY_URL = process.env.INVENTORY_URL || 'http://localhost:3000';
const ORDERS_URL = process.env.ORDERS_URL || 'http://localhost:3001';
const PAYMENTS_URL = process.env.PAYMENTS_URL || 'http://localhost:3002';

app.use(logger('dev'));

app.get('/health', (req, res) => {
  res.json({status: 'ok', gateway: true});
});

app.use(
  createProxyMiddleware({
    pathFilter: '/inventory/**',
    target: INVENTORY_URL,
    changeOrigin: true,
    pathRewrite: {'^/inventory': '/books'},
  }),
);

app.use(
  createProxyMiddleware({
    pathFilter: '/orders/**',
    target: ORDERS_URL,
    changeOrigin: true,
  }),
);

app.use(
  createProxyMiddleware({
    pathFilter: '/payments/**',
    target: PAYMENTS_URL,
    changeOrigin: true,
  }),
);

app.listen(PORT, () => {
  console.log(`API Gateway démarrée sur http://localhost:${PORT}`);
  console.log(`  /inventory -> ${INVENTORY_URL} (/books)`);
  console.log(`  /orders    -> ${ORDERS_URL} (/orders)`);
  console.log(`  /payments  -> ${PAYMENTS_URL} (/payments)`);
});
