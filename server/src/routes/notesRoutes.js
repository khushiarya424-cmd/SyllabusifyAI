

console.log("NOTES ROUTES LOADED");



const express = require("express");

const router = express.Router();

const {
  generateNotes,
} = require("../controllers/notesController");

router.post("/notes", generateNotes);

module.exports = router;