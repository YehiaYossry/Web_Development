const mongoose = require('mongoose');
const app = require('./app');

// Both values come from the environment: .env locally, Variables on Railway
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

if (MONGO_URI) {
    mongoose.connect(MONGO_URI)
        .then(() => console.log('Database connected'))
        .catch(error => {
            console.error('Database connection error:', error.message);
            process.exit(1);
        });
} else {
    console.warn('MONGO_URI is not set: /books will not work');
}

app.listen(PORT, '0.0.0.0', () => console.log(`Listening on ${PORT}`));

// Node runs as PID 1 in the container, so it must handle Ctrl+C and docker stop itself
for (const signal of ['SIGINT', 'SIGTERM']) {
    process.on(signal, () => process.exit(0));
}
