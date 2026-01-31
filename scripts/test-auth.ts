import prisma from '../src/lib/prisma';
import bcrypt from 'bcryptjs';

async function testAuth() {
  try {
    console.log('🔍 Checking database connection...');
    
    // Check if we can connect to the database
    await prisma.$connect();
    console.log('✅ Database connected successfully');
    
    // Count users
    const userCount = await prisma.user.count();
    console.log(`📊 Total users in database: ${userCount}`);
    
    // List first 5 users (without passwords)
    const users = await prisma.user.findMany({
      take: 5,
      select: {
        id: true,
        email: true,
        name: true,
        createdAt: true,
      },
    });
    
    console.log('\n👥 Sample users:');
    users.forEach((user, index) => {
      console.log(`${index + 1}. ${user.email} (${user.name}) - Created: ${user.createdAt}`);
    });
    
    // Create a test user if none exist
    if (userCount === 0) {
      console.log('\n⚠️  No users found. Creating test user...');
      const hashedPassword = await bcrypt.hash('password123', 12);
      
      const testUser = await prisma.user.create({
        data: {
          email: 'test@example.com',
          name: 'Test User',
          username: 'testuser',
          password: hashedPassword,
        },
      });
      
      console.log('✅ Test user created:');
      console.log('   Email: test@example.com');
      console.log('   Password: password123');
      console.log('   ID:', testUser.id);
    }
    
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

testAuth();
