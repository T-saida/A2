'use strict';
const fs = require('node:fs/promises');
const path = require('node:path');
const crypto = require('node:crypto');
const FILE = path.join(__dirname, '..', 'data', 'doctors.json');

const all = async () => JSON.parse(await fs.readFile(FILE, 'utf8'));
const save = (items) => fs.writeFile(FILE, JSON.stringify(items, null, 2));
const find = async (id) => (await all()).find((d) => d.id === id);

async function create(data) {
  const now = new Date().toISOString();
  const item = { id: crypto.randomUUID(), ...data, createdAt: now, updatedAt: now };
  await save([...(await all()), item]);
  return item;
}
async function update(id, data) {
  await save((await all()).map((d) => (d.id === id ? { ...d, ...data, updatedAt: new Date().toISOString() } : d)));
}
const remove = async (id) => save((await all()).filter((d) => d.id !== id));

module.exports = { all, find, create, update, remove };
