const mongoose = require('mongoose');
const { Schema } = mongoose;

const ActivitySchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    action: {
        type: String,
        required: true, // e.g., "LOGIN", "REGISTER", "CREATE_RESUME", "UPDATE_RESUME", "DELETE_RESUME", "EXPORT_RESUME"
    },
    details: {
        type: String,
        default: ""
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("Activity", ActivitySchema);
