'use strict';
const SPECIALTIES = ['therapist', 'cardiologist', 'pediatrician', 'surgeon', 'neurologist'];
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
module.exports = {
  SPECIALTIES, DAYS,
  doctor: {
    fullName: { type: 'string' },
    specialty: { type: 'enum', options: SPECIALTIES },
    experienceYears: { type: 'int', min: 0, max: 60 },
    room: { type: 'string' },
    workingDays: { type: 'array', options: DAYS },
    slotMinutes: { type: 'int', min: 10, max: 60 },
  },
};
