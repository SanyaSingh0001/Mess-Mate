// Mess incharge can add NGOs they personally know
// These get stored in DB and shown alongside directory

import mongoose from "mongoose"

const LocalNgoSchema = new mongoose.Schema({
  addedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  name: { type: String, required: true },
  type: { type: String, default: "Local NGO" },
  city: String,
  state: String,
  phone: String,
  email: String,
  website: String,
  description: String,
  accepts: String,
  createdAt: { type: Date, default: Date.now }
})

const LocalNgo = mongoose.models.LocalNgo ||
  mongoose.model("LocalNgo", LocalNgoSchema)

export default LocalNgo