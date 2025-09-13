const db = require('../Database/Database');
const News = db.News;

class NewsService {
  // Get all news
  static async getAllNews() {
    return News.find();
  }

  // Add a new news item
  static async addNews(newsData) {
    const news = new News(newsData);
    return news.save();
  }

  // Get a news item by ID
  static async getNewsById(id) {
    return News.findById(id);
  }

  // Update a news item
  static async updateNews(id, newsData) {
    return News.findByIdAndUpdate(id, newsData, { new: true });
  }

  // Delete a news item
  static async deleteNews(id) {
    return News.findByIdAndDelete(id);
  }
}

module.exports = NewsService;