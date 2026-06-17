const express = require('express');
const router = express.Router();
const api = require('../services/api').payments;

router.get('/', async (req, res, next) => {
  try {
    const payments = await api.list();
    res.render('payments/list', {payments, message: req.query.message});
  } catch (err) {
    next(err);
  }
});

router.get('/new', (req, res) => {
  res.render('payments/new', {error: null});
});

router.post('/', async (req, res) => {
  try {
    const {orderId, amount, paymentMethod, status} = req.body;
    await api.create({
      orderId,
      amount: Number(amount),
      paymentMethod,
      status,
    });
    res.redirect('/payments?message=' + encodeURIComponent('Paiement créé avec succès'));
  } catch (err) {
    res.render('payments/new', {error: 'Impossible de créer le paiement (orderId et montant requis).'});
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const payment = await api.get(req.params.id);
    res.render('payments/detail', {payment});
  } catch (err) {
    next(err);
  }
});

router.get('/:id/edit', async (req, res, next) => {
  try {
    const payment = await api.get(req.params.id);
    res.render('payments/edit', {payment, error: null});
  } catch (err) {
    next(err);
  }
});

router.post('/:id', async (req, res, next) => {
  try {
    const {orderId, amount, paymentMethod, status} = req.body;
    await api.update(req.params.id, {
      orderId,
      amount: Number(amount),
      paymentMethod,
      status,
    });
    res.redirect('/payments?message=' + encodeURIComponent('Paiement modifié avec succès'));
  } catch (err) {
    next(err);
  }
});

router.post('/:id/delete', async (req, res, next) => {
  try {
    await api.remove(req.params.id);
    res.redirect('/payments?message=' + encodeURIComponent('Paiement supprimé'));
  } catch (err) {
    next(err);
  }
});

module.exports = router;
