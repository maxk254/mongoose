// app.js

require("dotenv").config();
const mongoose = require("mongoose");
const Person = require("./person"); // Import the Person model

// Connect to the database
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("Successfully connected to MongoDB!");
    // Start running your database operations here
    runOperations();
  })
  .catch((err) => {
    console.error("Connection error:", err);
  });

// An async function to hold all the operations
async function runOperations() {
  // ---- 1. Create and Save a Record of a Model ----
  const newPerson = new Person({
    name: "John Doe",
    age: 30,
    favoriteFoods: ["pizza", "pasta"],
  });

  try {
    const savedPerson = await newPerson.save();
    console.log("Successfully saved a new person:", savedPerson);
  } catch (err) {
    console.error("Error saving person:", err);
  }

  // ---- 2. Create Many Records with model.create() ----
  const arrayOfPeople = [
    { name: "Jane Smith", age: 25, favoriteFoods: ["sushi", "tacos"] },
    { name: "Peter Jones", age: 40, favoriteFoods: ["steak", "salad"] },
    {
      name: "Mary Johnson",
      age: 28,
      favoriteFoods: ["burritos", "quesadillas"],
    },
  ];

  try {
    const createdPeople = await Person.create(arrayOfPeople);
    console.log("Successfully created multiple people:", createdPeople);
  } catch (err) {
    console.error("Error creating people:", err);
  }

  // ---- 3. Use model.find() to Search Your Database ----
  try {
    const peopleNamedJohn = await Person.find({ name: "John Doe" });
    console.log("Found people named John Doe:", peopleNamedJohn);
  } catch (err) {
    console.error("Error finding people:", err);
  }

  // ---- 4. Use model.findOne() ----
  try {
    const personWithSushi = await Person.findOne({ favoriteFoods: "sushi" });
    console.log("Found one person who likes sushi:", personWithSushi);
  } catch (err) {
    console.error("Error finding one person:", err);
  }

  // ---- 5. Use model.findById() ----
  // You'll need to get a valid ID from your database for this.
  // Assuming you have an ID from a previous operation:
  // const personId = peopleNamedJohn[0]._id;
  // try {
  //     const foundPersonById = await Person.findById(personId);
  //     console.log('Found person by ID:', foundPersonById);
  // } catch (err) {
  //     console.error('Error finding person by ID:', err);
  // }

  // (Continue with the other operations from the instructions, following a similar try...catch pattern)
  // Make sure to handle the `done` callback if you're using an older style of functions.
}
