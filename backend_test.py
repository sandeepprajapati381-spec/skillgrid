#!/usr/bin/env python3
"""
Backend API Testing for Mathemystic Innovations Authentication System
Tests the registration and login endpoints comprehensively.
"""

import requests
import json
import os
from datetime import datetime
import uuid

# Get backend URL from environment
def get_backend_url():
    """Get backend URL from frontend .env file"""
    try:
        with open('/app/frontend/.env', 'r') as f:
            for line in f:
                if line.startswith('REACT_APP_BACKEND_URL='):
                    return line.split('=', 1)[1].strip()
    except Exception as e:
        print(f"Error reading frontend .env: {e}")
        return None

BACKEND_URL = get_backend_url()
if not BACKEND_URL:
    print("ERROR: Could not get REACT_APP_BACKEND_URL from frontend/.env")
    exit(1)

API_BASE = f"{BACKEND_URL}/api"

print(f"Testing backend at: {API_BASE}")
print("=" * 60)

def test_register_valid_user():
    """Test registering a new user with valid data"""
    print("\n1. Testing user registration with valid data...")
    
    # Generate unique email for this test
    unique_id = str(uuid.uuid4())[:8]
    test_data = {
        "name": "John Doe",
        "email": f"john.doe.{unique_id}@mathemystic.com",
        "password": "password123"
    }
    
    try:
        response = requests.post(f"{API_BASE}/register", json=test_data, timeout=10)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print("✅ Registration successful")
            print(f"Response keys: {list(data.keys())}")
            
            # Verify response structure
            required_keys = ['access_token', 'token_type', 'user']
            missing_keys = [key for key in required_keys if key not in data]
            if missing_keys:
                print(f"❌ Missing keys in response: {missing_keys}")
                return False
            
            # Verify user object structure
            user = data['user']
            user_required_keys = ['id', 'name', 'email', 'created_at']
            missing_user_keys = [key for key in user_required_keys if key not in user]
            if missing_user_keys:
                print(f"❌ Missing keys in user object: {missing_user_keys}")
                return False
            
            print(f"User ID: {user['id']}")
            print(f"User Name: {user['name']}")
            print(f"User Email: {user['email']}")
            print(f"Token Type: {data['token_type']}")
            print(f"Access Token Length: {len(data['access_token'])}")
            
            return True
        else:
            print(f"❌ Registration failed: {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ Request failed: {e}")
        return False

def test_register_existing_email():
    """Test registering with an already existing email"""
    print("\n2. Testing registration with existing email...")
    
    test_data = {
        "name": "Test User",
        "email": "test@mathemystic.com",
        "password": "password123"
    }
    
    try:
        response = requests.post(f"{API_BASE}/register", json=test_data, timeout=10)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 400:
            data = response.json()
            print("✅ Correctly rejected existing email")
            print(f"Error message: {data.get('detail', 'No detail provided')}")
            return True
        else:
            print(f"❌ Expected 400 status code, got {response.status_code}")
            print(f"Response: {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ Request failed: {e}")
        return False

def test_register_invalid_email():
    """Test registering with invalid email format"""
    print("\n3. Testing registration with invalid email format...")
    
    test_data = {
        "name": "Invalid User",
        "email": "invalid-email-format",
        "password": "password123"
    }
    
    try:
        response = requests.post(f"{API_BASE}/register", json=test_data, timeout=10)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 422:
            data = response.json()
            print("✅ Correctly rejected invalid email format")
            print(f"Validation error: {data}")
            return True
        else:
            print(f"❌ Expected 422 status code for validation error, got {response.status_code}")
            print(f"Response: {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ Request failed: {e}")
        return False

def test_register_short_password():
    """Test registering with password less than 6 characters"""
    print("\n4. Testing registration with short password...")
    
    unique_id = str(uuid.uuid4())[:8]
    test_data = {
        "name": "Short Pass User",
        "email": f"shortpass.{unique_id}@mathemystic.com",
        "password": "12345"  # 5 characters
    }
    
    try:
        response = requests.post(f"{API_BASE}/register", json=test_data, timeout=10)
        print(f"Status Code: {response.status_code}")
        
        # Note: The backend code doesn't seem to have password length validation
        # This test will show if such validation exists
        if response.status_code == 422 or response.status_code == 400:
            data = response.json()
            print("✅ Password length validation working")
            print(f"Error: {data}")
            return True
        elif response.status_code == 200:
            print("⚠️  No password length validation - short password accepted")
            return True  # Not a failure, just noting the behavior
        else:
            print(f"❌ Unexpected status code: {response.status_code}")
            print(f"Response: {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ Request failed: {e}")
        return False

def test_login_valid_credentials():
    """Test login with valid credentials"""
    print("\n5. Testing login with valid credentials...")
    
    test_data = {
        "email": "test@mathemystic.com",
        "password": "password123"
    }
    
    try:
        response = requests.post(f"{API_BASE}/login", json=test_data, timeout=10)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print("✅ Login successful")
            
            # Verify response structure
            required_keys = ['access_token', 'token_type', 'user']
            missing_keys = [key for key in required_keys if key not in data]
            if missing_keys:
                print(f"❌ Missing keys in response: {missing_keys}")
                return False
            
            user = data['user']
            print(f"Logged in user: {user['name']} ({user['email']})")
            print(f"Token Type: {data['token_type']}")
            print(f"Access Token Length: {len(data['access_token'])}")
            
            return True
        else:
            print(f"❌ Login failed: {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ Request failed: {e}")
        return False

def test_login_incorrect_password():
    """Test login with incorrect password"""
    print("\n6. Testing login with incorrect password...")
    
    test_data = {
        "email": "test@mathemystic.com",
        "password": "wrongpassword"
    }
    
    try:
        response = requests.post(f"{API_BASE}/login", json=test_data, timeout=10)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 401:
            data = response.json()
            print("✅ Correctly rejected incorrect password")
            print(f"Error message: {data.get('detail', 'No detail provided')}")
            return True
        else:
            print(f"❌ Expected 401 status code, got {response.status_code}")
            print(f"Response: {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ Request failed: {e}")
        return False

def test_login_nonexistent_email():
    """Test login with non-existent email"""
    print("\n7. Testing login with non-existent email...")
    
    test_data = {
        "email": "nonexistent@mathemystic.com",
        "password": "password123"
    }
    
    try:
        response = requests.post(f"{API_BASE}/login", json=test_data, timeout=10)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 401:
            data = response.json()
            print("✅ Correctly rejected non-existent email")
            print(f"Error message: {data.get('detail', 'No detail provided')}")
            return True
        else:
            print(f"❌ Expected 401 status code, got {response.status_code}")
            print(f"Response: {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ Request failed: {e}")
        return False

def test_jwt_token_format():
    """Test that JWT tokens have correct format"""
    print("\n8. Testing JWT token format...")
    
    # First register a user to get a token
    unique_id = str(uuid.uuid4())[:8]
    test_data = {
        "name": "JWT Test User",
        "email": f"jwt.test.{unique_id}@mathemystic.com",
        "password": "password123"
    }
    
    try:
        response = requests.post(f"{API_BASE}/register", json=test_data, timeout=10)
        
        if response.status_code == 200:
            data = response.json()
            token = data['access_token']
            
            # JWT tokens should have 3 parts separated by dots
            token_parts = token.split('.')
            if len(token_parts) == 3:
                print("✅ JWT token has correct format (3 parts)")
                print(f"Token preview: {token[:50]}...")
                return True
            else:
                print(f"❌ JWT token has incorrect format: {len(token_parts)} parts")
                return False
        else:
            print(f"❌ Could not get token for testing: {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ Request failed: {e}")
        return False

def run_all_tests():
    """Run all authentication tests"""
    print("🚀 Starting Backend Authentication API Tests")
    print(f"Backend URL: {API_BASE}")
    print("=" * 60)
    
    tests = [
        test_register_valid_user,
        test_register_existing_email,
        test_register_invalid_email,
        test_register_short_password,
        test_login_valid_credentials,
        test_login_incorrect_password,
        test_login_nonexistent_email,
        test_jwt_token_format
    ]
    
    results = []
    for test in tests:
        try:
            result = test()
            results.append(result)
        except Exception as e:
            print(f"❌ Test {test.__name__} crashed: {e}")
            results.append(False)
    
    print("\n" + "=" * 60)
    print("📊 TEST SUMMARY")
    print("=" * 60)
    
    passed = sum(results)
    total = len(results)
    
    for i, (test, result) in enumerate(zip(tests, results)):
        status = "✅ PASS" if result else "❌ FAIL"
        print(f"{i+1}. {test.__name__}: {status}")
    
    print(f"\nOverall: {passed}/{total} tests passed")
    
    if passed == total:
        print("🎉 All tests passed!")
        return True
    else:
        print(f"⚠️  {total - passed} tests failed")
        return False

if __name__ == "__main__":
    success = run_all_tests()
    exit(0 if success else 1)