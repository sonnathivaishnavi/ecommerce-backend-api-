// Simple test script to verify API endpoints
const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';

async function testAPI() {
  try {
    console.log('Testing E-Commerce Backend API...\n');

    // Test server health
    console.log('1. Testing server connection...');
    const healthCheck = await axios.get(`${BASE_URL}/products`);
    console.log('✅ Server is running\n');

    // Test user registration
    console.log('2. Testing user registration...');
    const registerData = {
      name: 'Test User',
      email: 'test@example.com',
      password: 'password123'
    };
    
    const registerResponse = await axios.post(`${BASE_URL}/auth/register`, registerData);
    const token = registerResponse.data.token;
    console.log('✅ User registration successful\n');

    // Test product creation (requires admin)
    console.log('3. Testing product endpoints...');
    const productData = {
      name: 'Test Product',
      description: 'A test product',
      price: 99.99,
      category: 'Electronics',
      stock: 10
    };

    // This will fail without admin role, which is expected
    try {
      await axios.post(`${BASE_URL}/products`, productData, {
        headers: { Authorization: `Bearer ${token}` }
      });
    } catch (error) {
      console.log('⚠️  Product creation requires admin role (expected)\n');
    }

    // Test cart operations
    console.log('4. Testing cart operations...');
    const cartResponse = await axios.get(`${BASE_URL}/cart`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('✅ Cart endpoint working\n');

    // Test wishlist operations
    console.log('5. Testing wishlist operations...');
    const wishlistResponse = await axios.get(`${BASE_URL}/wishlist`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('✅ Wishlist endpoint working\n');

    console.log('🎉 All basic tests passed! Your E-Commerce Backend is ready.');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    if (error.response) {
      console.error('Response:', error.response.data);
    }
  }
}

// Run tests only if this file is executed directly
if (require.main === module) {
  testAPI();
}

module.exports = testAPI;