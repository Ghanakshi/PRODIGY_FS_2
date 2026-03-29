const Admin = require('./models/Admin');
const { connectDB } = require('./config/db');
const dotenv = require('dotenv');

dotenv.config();

const seed = async () => {
  await connectDB();
  
  const email = 'admin@example.com';
  const password = 'password123';
  
  try {
    const existing = await Admin.findOne({ where: { email } });
    if (existing) {
      console.log('✅ Admin already exists.');
      process.exit(0);
    }
    
    await Admin.create({ email, password });
    console.log('🚀 Default Admin Created (SQLite):');
    console.log(`📧 Email: ${email}`);
    console.log(`🔑 Password: ${password}`);
    process.exit(0);
  } catch (err) {
    console.error('❌ Error seeding admin:', err);
    process.exit(1);
  }
};

seed();
