import mongoose from "mongoose"

const NotificationSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  message: {
    type: String,
    required: true
  },
  createdBy: {
    type: String  // warden's name
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
})

const Notification = mongoose.models.Notification ||
  mongoose.model("Notification", NotificationSchema)

export default Notification