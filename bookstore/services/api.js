const axios = require('axios');

const GATEWAY_URL = process.env.GATEWAY_URL || 'http://localhost:9001';

const client = axios.create({baseURL: GATEWAY_URL, timeout: 5000});

function resource(prefix) {
  return {
    list: async () => (await client.get(prefix)).data,
    get: async id => (await client.get(`${prefix}/${id}`)).data,
    create: async data => (await client.post(prefix, data)).data,
    update: async (id, data) => (await client.patch(`${prefix}/${id}`, data)).data,
    remove: async id => (await client.delete(`${prefix}/${id}`)).data,
  };
}

module.exports = {
  books: resource('/inventory'),
  orders: resource('/orders'),
  payments: resource('/payments'),
};
