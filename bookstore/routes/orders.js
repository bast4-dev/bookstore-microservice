const express = require('express');
const router = express.Router();
const api = require('../services/api').orders;

router.get('/', async (req, res, next) => {
  try {
    const orders = await api.list();
    res.render('orders/list', {orders, message: req.query.message});
  } catch (err) {
    next(err);
  }
});

router.get('/new', (req, res) => {
  res.render('orders/new', {error: null});
});

router.post('/', async (req, res) => {
  try {
    const {customerName, totalAmount, status} = req.body;
    await api.create({
      customerName,
      totalAmount: Number(totalAmount),
      status,
    });
    res.redirect('/orders?message=' + encodeURIComponent('Commande créée avec succès'));
  } catch (err) {
    res.render('orders/new', {error: 'Impossible de créer la commande (nom client et montant requis).'});
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const order = await api.get(req.params.id);
    res.render('orders/detail', {order});
  } catch (err) {
    next(err);
  }
});

router.get('/:id/edit', async (req, res, next) => {
  try {
    const order = await api.get(req.params.id);
    res.render('orders/edit', {order, error: null});
  } catch (err) {
    next(err);
  }
});

router.post('/:id', async (req, res, next) => {
  try {
    const {customerName, totalAmount, status} = req.body;
    await api.update(req.params.id, {
      customerName,
      totalAmount: Number(totalAmount),
      status,
    });
    res.redirect('/orders?message=' + encodeURIComponent('Commande modifiée avec succès'));
  } catch (err) {
    next(err);
  }
});

router.post('/:id/delete', async (req, res, next) => {
  try {
    await api.remove(req.params.id);
    res.redirect('/orders?message=' + encodeURIComponent('Commande supprimée'));
  } catch (err) {
    next(err);
  }
});

module.exports = router;
