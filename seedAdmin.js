const mongoose = require('mongoose');
const User = require('./models/User');

const MONGO_URI = 'mongodb+srv://zwelishasiwela2:X8IB42VlqWJBwkxh@cluster0.insd61y.mongodb.net/retail';

mongoose.connect(MONGO_URI)
  .then(async () => {
    console.log('Connected to MongoDB');

    const existing = await User.findOne({ email: 'zwelishat@gmail.com' });

    if (!existing) {
      const admin = new User({
        name: 'Zwelisha Siwela',
        email: 'zwelishat@gmail.com',
        password: 'P@ssword1',
        role: 'admin',
      });

      await admin.save();
      console.log('✅ Admin user created');
    } else {
      console.log('ℹ️ Admin user already exists');
    }

    mongoose.disconnect();
  })
  .catch(err => console.error('MongoDB error:', err));
