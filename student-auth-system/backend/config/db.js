// Using mock in-memory database instead of MongoDB
// Comment out MongoDB connection for development with mock data

const connectDB = async () => {
  console.log('Using mock in-memory database for development');
};

module.exports = connectDB;
