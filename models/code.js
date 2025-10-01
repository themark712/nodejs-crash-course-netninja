const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const codeSchema = new Schema({
  title: {
    type: String,
    required: true
  },
  type: {
    type: String,
    required: true
  },
  code: {
    type: [String],  // array of strings
    required: true
  },
  tags: [String] // array of strings
},
  { timestamps: true });

const Code = mongoose.model('Code', codeSchema, 'code');

module.exports = Code;