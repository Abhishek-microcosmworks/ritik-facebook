import mongoose from 'mongoose';

export async function connectDB(mongoUri) {
  const uri = mongoUri || process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/faceface';
  await mongoose.connect(uri, { autoIndex: true });
}

export function onDBEvents() {
  const connection = mongoose.connection;
  connection.on('connected', () => {
    // eslint-disable-next-line no-console
    console.log('MongoDB connected');
  });
  connection.on('error', (err) => {
    // eslint-disable-next-line no-console
    console.error('MongoDB connection error:', err);
  });
}


