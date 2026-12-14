import mongoose from 'mongoose';
import Place from './models/place.js';
import { validationResult } from 'express-validator';
import HttpError from './models/http-error.js';
import getCoordsForAddress from './util/location.js';

// mongoose.connect(
//   process.env.MONGODB_URI
// ).then(() => {
//     console.log('Connected to database');
// }).catch(() => {
//     console.log('Connection failed');
// });






