'use strict';
const { calculate } = require('../lib/calculator');
const { validate } = require('../lib/validate');
const storage = require('../lib/storage');

const form = (req, res) => res.render('calculator', { title: 'BMI calculator', values: {}, errors: {} });

async function submit(req, res) {
  const raw = req.body ?? {};
  const { ok, values, errors } = validate(raw);
  if (!ok) return res.status(400).render('calculator', { title: 'BMI calculator', values: raw, errors });
  const entry = await storage.add(values, calculate(values));
  const history = await storage.list(10);
  res.render('result', { title: 'Result', entry, history });
}

async function apiCalculate(req, res) {
  const { ok, values, errors } = validate(req.query);
  if (!ok) return res.status(400).json({ error: 'ValidationError', details: errors });
  const result = calculate(values);
  await storage.add(values, result);
  res.json({ input: values, result, calculatedAt: new Date().toISOString() });
}

async function history(req, res) {
  const raw = req.query.limit;
  const limit = raw === undefined ? 20 : Number(raw);
  if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
    return res.status(400).json({ error: 'ValidationError', details: { limit: 'limit must be an integer from 1 to 100' } });
  }
  res.json(await storage.list(limit));
}

async function clear(req, res) {
  await storage.clear();
  res.status(204).end();
}

const about = (req, res) => res.render('about', { title: 'About' });

module.exports = { form, submit, apiCalculate, history, clear, about };
