const mongoose = require('mongoose');
const app = require('./lab8');
const port = process.env.PORT || 5000;

if (process.env.MONGO_URI) {
    mongoose.connect(process.env.MONGO_URI)
        .then(() => console.log('Connected to MongoDB'))
        .catch(err => console.error('MongoDB connection error:', err));
}

app.listen(port, "0.0.0.0", () => {
    console.log(`Server is running on port ${port}`);
});