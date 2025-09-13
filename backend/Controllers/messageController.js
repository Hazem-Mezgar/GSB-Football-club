const MessageService = require('../Services/messageService');

class MessageController {
  static async createMessage(req, res) {
    try {
      const { name, message } = req.body;
      const newMessage = await MessageService.createMessage(name, message);
      res.status(201).json(newMessage);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  static async getAllMessages(req, res) {
    try {
      const messages = await MessageService.getAllMessages();
      res.json(messages);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  static async getMessageById(req, res) {
    try {
      const message = await MessageService.getMessageById(req.params.id);
      res.json(message);
    } catch (error) {
      res.status(404).json({ message: error.message });
    }
  }

  static async updateMessage(req, res) {
    try {
      const { name, message } = req.body;
      const updatedMessage = await MessageService.updateMessage(req.params.id, name, message);
      res.json(updatedMessage);
    } catch (error) {
      res.status(404).json({ message: error.message });
    }
  }

  static async deleteMessage(req, res) {
    try {
      const result = await MessageService.deleteMessage(req.params.id);
      res.json(result);
    } catch (error) {
      res.status(404).json({ message: error.message });
    }
  }
}

module.exports = MessageController;