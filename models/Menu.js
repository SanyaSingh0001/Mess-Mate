import mongoose from "mongoose"

const MenuSchema = new mongoose.Schema({
  day: {
    type: String,
    enum: ["Monday", "Tuesday", "Wednesday", 
           "Thursday", "Friday", "Saturday", "Sunday"]
  },
  mealTime: {
    type: String,
    enum: ["Breakfast", "Lunch", "Dinner"]
  },
  items: [String],    
  // array of strings like ["Poha", "Chai", "Banana"]
  
  updatedAt: {
    type: Date,
    default: Date.now
  }
})

const Menu = mongoose.models.Menu || mongoose.model("Menu", MenuSchema)

export default Menu