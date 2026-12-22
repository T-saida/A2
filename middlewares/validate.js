'use strict';
module.exports = (schema) => (req, res, next) => {
  const body = req.body ?? {};
  const values = {};
  const errors = {};
  for (const [name, rule] of Object.entries(schema)) {
    if (rule.type === 'array') {
      const list = [].concat(body[name] ?? []); // один чекбокс приходит строкой
      values[name] = list;
      if (!list.length || list.some((v) => !rule.options.includes(v))) errors[name] = 'Choose at least one day';
      continue;
    }
    const text = String(body[name] ?? '').trim();
    values[name] = text;
    if (!text) errors[name] = 'Required';
    else if (rule.type === 'enum' && !rule.options.includes(text)) errors[name] = 'Unknown value';
    else if (rule.type === 'int') {
      const n = Number(text);
      if (!Number.isInteger(n) || n < rule.min || n > rule.max) errors[name] = `Integer from ${rule.min} to ${rule.max}`;
      else values[name] = n;
    }
  }
  if (Object.keys(errors).length) {
    return res.status(400).render('doctors/form', { title: 'Doctor', id: req.params.id, values, errors });
  }
  req.data = values;
  next();
};
