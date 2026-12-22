'use strict';
const repo = require('../repositories/doctors');

// Бизнес-правило: в один день кабинет занимает только один врач
async function checkRoom(data, id) {
  const busy = (await repo.all()).find(
    (d) => d.id !== id && d.room === data.room && d.workingDays.some((day) => data.workingDays.includes(day)),
  );
  if (busy) throw Object.assign(new Error(`Room ${data.room} is taken by ${busy.fullName} on these days`), { status: 409 });
}

async function list({ q = '', specialty = '', sort = 'fullName' }) {
  const text = String(q).toLowerCase();
  const items = (await repo.all()).filter(
    (d) => `${d.fullName} ${d.room}`.toLowerCase().includes(text) && (!specialty || d.specialty === specialty),
  );
  return items.sort((a, b) =>
    sort === 'experienceYears' ? b.experienceYears - a.experienceYears : a.fullName.localeCompare(b.fullName));
}

const create = async (data) => { await checkRoom(data); return repo.create(data); };
const update = async (id, data) => { await checkRoom(data, id); return repo.update(id, data); };

module.exports = { list, create, update, find: repo.find, remove: repo.remove };
