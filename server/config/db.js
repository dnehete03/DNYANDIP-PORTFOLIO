import mongoose from 'mongoose';

let isConnected = false;

// Helper to mask credentials when logging MongoDB URI
export const sanitizeMongoUri = (rawUri) => {
  if (!rawUri) return 'not-configured';
  return rawUri.replace(/(mongodb(?:\+srv)?:\/\/[^:]+:)([^@]+)(@)/, '$1***$3');
};

export const connectDB = async () => {
  if (isConnected && mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  const rawUri = process.env.MONGODB_URI || '';

  if (!rawUri || rawUri.includes('YOUR_MONGODB_ATLAS_CONNECTION_STRING')) {
    console.warn('[MongoDB Atlas Notice] MONGODB_URI is not set or using placeholder in server/.env.');
    console.warn('[MongoDB Atlas Notice] The server will run in offline mode using verified fallback datasets.');
    console.warn('[MongoDB Atlas Notice] Provide your MongoDB Atlas connection string to activate live database storage.');
    return null;
  }

  try {
    const conn = await mongoose.connect(rawUri, {
      dbName: 'dnyandip_portfolio',
      serverSelectionTimeoutMS: 5000,
    });

    isConnected = true;
    console.log(`[MongoDB] Connected successfully to host: ${conn.connection.host}`);
    console.log(`[MongoDB] Database target: ${conn.connection.name || 'dnyandip_portfolio'}`);
    return conn;
  } catch (error) {
    isConnected = false;
    console.warn(`[MongoDB Warning] Could not connect to MongoDB Atlas cluster.`);
    console.warn(`[MongoDB Info] Target: ${sanitizeMongoUri(rawUri)}`);
    console.warn(`[MongoDB Info] Reason: ${error.message}`);
    console.warn(`[MongoDB Info] Note: Please check IP whitelist (0.0.0.0/0) in MongoDB Atlas Network Access and verify credentials.`);
    console.warn(`[MongoDB Info] The server will continue running. Read APIs will serve verified fallback data until connected.`);
    return null;
  }
};

// Event Listeners for graceful monitoring
mongoose.connection.on('connected', () => {
  isConnected = true;
  console.log('[MongoDB Event] Active database connection established.');
});

mongoose.connection.on('disconnected', () => {
  isConnected = false;
  console.warn('[MongoDB Event] Disconnected from MongoDB cluster.');
});

mongoose.connection.on('error', (err) => {
  console.error('[MongoDB Event Error]:', err.message);
});

export const getDBStatus = () => {
  return {
    connected: mongoose.connection.readyState === 1,
    readyState: mongoose.connection.readyState,
    host: mongoose.connection.host || null,
    name: mongoose.connection.name || 'dnyandip_portfolio',
  };
};
