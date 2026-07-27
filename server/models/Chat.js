import mongoose from 'mongoose';

const chatSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    sender: {
        type: String,
        enum: ['user', 'ai'],
        required: true
    },
    text: {
        type: String,
        required: true
    },
    ageGroup: {
        type: String,
        enum: ['kid', 'elder'],
        default: 'kid'
    }
}, {
    timestamps: true
});

const Chat = mongoose.model('Chat', chatSchema);

export default Chat;
