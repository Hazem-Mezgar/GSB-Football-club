/*require('dotenv').config();
const mongoose = require('mongoose');
const db = {};

mongoose.Promise = global.Promise;
mongoose.set('strictQuery', false);
db.mongoose = mongoose;
db.url = process.env.DATABASE_URL;
db.Admin = require('../Models/Admin')(mongoose);
db.Joueur = require('../Models/Joueur');

module.exports = db;*/
require('dotenv').config();
const mongoose = require('mongoose');
const db = {};

mongoose.Promise = global.Promise;
mongoose.set('strictQuery', false);

db.mongoose = mongoose;
db.url = process.env.DATABASE_URL;
db.Joueur = require('../Models/Joueur');
db.News = require('../Models/News');
db.Galerie = require('../Models/Galerie');
db.Classement = require('../Models/Classement');
db.Match = require('../Models/Match');
db.Message = require('../Models/Message');
db.Admin = require('../Models/Admin');
module.exports = db;