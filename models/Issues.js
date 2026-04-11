import mongoose from 'mongoose';

const IssueSchema = new mongoose.Schema({
    studentId:{
        type:mongoose.Schema.Types.ObjectId, // Object is unique identifier for each document in MongoDB
        ref:'User', //user means this id points to a document in the User collection
        required:true
    },
    studentName:String,
    category:{
        type:String,
        enum:["Food", "Hygiene", "Staff", "Infrastructure", "Other"]
    },
    //THese filds only matters when category is food
    foodDetails:{
        day:{
            type:String,
            enum:["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
        },
        mealTime:{
            type:String,
            enum:["Breakfast", "Lunch", "Dinner"]
        },
        foodIssueType:{
            type: String,
            enum:["Poor Quality", "Less Quantity", "Not Hygienic","Wrong Item Served", "Other"]
        }
    },
    description:{
        type:String,
        required:true
    },
    status:{
        type:String,
        enum:["Pending", "In Progress", "Resolved"],
        default:"Pending"
    },
    createdAt:{
        type:Date,
        default:Date.now
    }
});
const Issue = mongoose.models.Issue || mongoose.model('Issue', IssueSchema);
export default Issue;