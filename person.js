// person.js

const mongoose = require("mongoose");
const Schema = mongoose.Schema;

// Define the schema for a Person
const personSchema = new Schema({
  name: {
    type: String,
    required: true,
  },
  age: {
    type: Number,
  },
  favoriteFoods: {
    type: [String],
  },
});

// Create and export the Person model
module.exports = mongoose.model("Person", personSchema);
