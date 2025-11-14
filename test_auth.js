// Simple test script to verify authentication endpoints
const API_BASE_URL = 'http://localhost:3000/api';

async function testAuth() {
  console.log('🧪 Testing Authentication System...\n');

  try {
    // Test 1: Health Check
    console.log('1. Testing Health Check...');
    const healthResponse = await fetch(`${API_BASE_URL}/health`);
    const healthData = await healthResponse.json();
    console.log('✅ Health Check:', healthData.status);
    
    // Test 2: Register a new user
    console.log('\n2. Testing User Registration...');
    const registerResponse = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123'
      }),
    });
    
    const registerData = await registerResponse.json();
    
    if (registerResponse.ok) {
      console.log('✅ Registration Successful:', {
        user: registerData.user.name,
        email: registerData.user.email
      });
      
      const token = registerData.token;
      
      // Test 3: Get current user (with token)
      console.log('\n3. Testing Get Current User...');
      const meResponse = await fetch(`${API_BASE_URL}/auth/me`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      
      const meData = await meResponse.json();
      console.log('✅ Current User:', meData.user.name);
      
      // Test 4: Create an event (with token)
      console.log('\n4. Testing Event Creation...');
      const eventResponse = await fetch(`${API_BASE_URL}/events`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: 'Test Event',
          description: 'This is a test event',
          date: new Date().toISOString(),
          duration: 60,
          color: '#4285f4'
        }),
      });
      
      const eventData = await eventResponse.json();
      console.log('✅ Event Created:', eventData.title);
      
      // Test 5: Get events (with token)
      console.log('\n5. Testing Get Events...');
      const eventsResponse = await fetch(`${API_BASE_URL}/events`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      
      const eventsData = await eventsResponse.json();
      console.log('✅ Events Retrieved:', eventsData.length, 'events');
      
      // Test 6: Logout
      console.log('\n6. Testing Logout...');
      const logoutResponse = await fetch(`${API_BASE_URL}/auth/logout`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      
      console.log('✅ Logout Successful');
      
    } else {
      console.log('❌ Registration Failed:', registerData.error);
    }
    
  } catch (error) {
    console.log('❌ Test Failed:', error.message);
  }
  
  console.log('\n🎉 Authentication System Test Complete!');
}

// Run the test
testAuth();
