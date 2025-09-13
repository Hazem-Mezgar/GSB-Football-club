const Message = require('../Models/Message');

class MessageService {
  static async createMessage(name, message) {
    if (!name || !message) {
      throw new Error('Name and message are required');
    }
    const newMessage = new Message({ name, message });
    return await newMessage.save();
  }

  static async getAllMessages() {
    return await Message.find().sort({ createdAt: -1 });
  }

  static async getMessageById(id) {
    const message = await Message.findById(id);
    if (!message) {
      throw new Error('Message not found');
    }
    return message;
  }

  static async updateMessage(id, name, message) {
    if (!name || !message) {
      throw new Error('Name and message are required');
    }
    const updatedMessage = await Message.findByIdAndUpdate(
      id,
      { name, message, updatedAt: Date.now() },
      { new: true, runValidators: true }
    );
    if (!updatedMessage) {
      throw new Error('Message not found');
    }
    return updatedMessage;
  }

  static async deleteMessage(id) {
    const deletedMessage = await Message.findByIdAndDelete(id);
    if (!deletedMessage) {
      throw new Error('Message not found');
    }
    return { message: 'Message deleted successfully' };
  }
}

module.exports = MessageService;