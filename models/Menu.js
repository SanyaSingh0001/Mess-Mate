// Changed: items is now array of objects with _id
// So we can delete individual items

import mongoose from "mongoose"

const MenuItemSchema = new mongoose.Schema({
  name: { type: String, required: true }
})

const MenuSchema = new mongoose.Schema({
  day: {
    type: String,
    enum: ["Monday","Tuesday","Wednesday",
           "Thursday","Friday","Saturday","Sunday"]
  },
  mealTime: {
    type: String,
    enum: ["Breakfast", "Lunch", "Dinner"]
  },
  items: [MenuItemSchema],   // array of {_id, name} objects
  updatedAt: { type: Date, default: Date.now }
})

const Menu = mongoose.models.Menu || mongoose.model("Menu", MenuSchema)
export default Menu