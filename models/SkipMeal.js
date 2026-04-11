import mongoose from "mongoose";
const SkipMealSchema = new mongoose.Schema({
    studentId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
    studentName:String,
    date: String,
    
    mealTime:{
        type:String,
        enum:["Breakfast", "Lunch", "Dinner"]
    },
    submittedAt: {
    type: Date,
    default: Date.now
  }
})

// This prevents same student submitting skip twice for same meal
// Like a unique constraint
SkipMealSchema.index(
  { studentId: 1, date: 1, mealTime: 1 }, 
  { unique: true }
)

const SkipMeal = mongoose.models.SkipMeal || 
                 mongoose.model("SkipMeal", SkipMealSchema)

export default SkipMeal