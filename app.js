'use strict';
const express = require('express');
const path = require('node:path');
const logger = require('./middlewares/logger');
const { notFound, errorHandler } = require('./middlewares/errors');
const calculatorRoutes = require('./routes/calculator');
const doctorRoutes = require('./routes/doctors');
const { SPECIALTIES, DAYS } = require('./schemas/doctor');

const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.locals.student = { name: 'Saida Tleugeldi', id: '251649', variant: '14', domain: 'Clinic Appointments' };
Object.assign(app.locals, { SPECIALTIES, DAYS });

app.use(logger);
app.use(express.urlencoded({ extended: false, limit: '10kb' }));
app.use(express.static(path.join(__dirname, 'public')));

app.use(calculatorRoutes);
app.use(doctorRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
