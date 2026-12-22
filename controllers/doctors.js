'use strict';
const service = require('../services/doctors');

const form = (res, status, id, values, errors = {}) =>
  res.status(status).render('doctors/form', { title: id ? 'Edit doctor' : 'New doctor', id, values, errors });

async function save(req, res, id) {
  try {
    const item = id ? await service.update(id, req.data) : await service.create(req.data);
    res.redirect(303, `/doctors/${id || item.id}`);
  } catch (err) {
    if (err.status !== 409) throw err;
    form(res, 409, id, req.data, { room: err.message });
  }
}

module.exports = {
  list: async (req, res) =>
    res.render('doctors/list', { title: 'Doctors', items: await service.list(req.query), query: req.query }),
  newForm: (req, res) => form(res, 200, undefined, {}),
  show: (req, res) => res.render('doctors/show', { title: req.item.fullName, d: req.item }),
  editForm: (req, res) => form(res, 200, req.item.id, req.item),
  create: (req, res) => save(req, res),
  update: (req, res) => save(req, res, req.item.id),
  remove: async (req, res) => { await service.remove(req.item.id); res.redirect(303, '/doctors'); },
  apiList: async (req, res) => res.json(await service.list(req.query)),
  apiShow: (req, res) => res.json(req.item),
};
