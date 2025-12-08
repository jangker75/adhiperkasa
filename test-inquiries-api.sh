#!/bin/bash
# Test script untuk verify inquiries API endpoints

BASE_URL="http://localhost:3000"
TOKEN="" # Will be set after login

echo "🧪 Testing Inquiries API Endpoints"
echo "=================================="

# 1. Login first to get token
echo ""
echo "1️⃣  Testing LOGIN..."
LOGIN_RESPONSE=$(curl -s -X POST "$BASE_URL/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@adhiperkasa.com",
    "password": "admin123"
  }')

TOKEN=$(echo $LOGIN_RESPONSE | grep -o '"token":"[^"]*"' | cut -d'"' -f4)

if [ -z "$TOKEN" ]; then
  echo "❌ Login failed"
  echo "$LOGIN_RESPONSE"
  exit 1
fi

echo "✅ Login successful"
echo "Token: ${TOKEN:0:20}..."

# 2. Test GET /api/inquiries (list)
echo ""
echo "2️⃣  Testing GET /api/inquiries..."
GET_INQUIRIES=$(curl -s -X GET "$BASE_URL/api/inquiries" \
  -H "Authorization: Bearer $TOKEN")

echo "Response: $GET_INQUIRIES"

# 3. Get first inquiry ID
INQUIRY_ID=$(echo $GET_INQUIRIES | grep -o '"id":"[^"]*"' | head -1 | cut -d'"' -f4)

if [ -z "$INQUIRY_ID" ]; then
  echo "❌ No inquiries found"
  exit 1
fi

echo "✅ Found inquiries"
echo "Using inquiry ID: $INQUIRY_ID"

# 4. Test GET /api/inquiries/[id]
echo ""
echo "3️⃣  Testing GET /api/inquiries/[id]..."
GET_INQUIRY=$(curl -s -X GET "$BASE_URL/api/inquiries/$INQUIRY_ID" \
  -H "Authorization: Bearer $TOKEN")

echo "Response: $GET_INQUIRY"

# 5. Test PATCH /api/inquiries/[id] - Update status
echo ""
echo "4️⃣  Testing PATCH /api/inquiries/[id] (Update Status)..."
PATCH_RESPONSE=$(curl -s -X PATCH "$BASE_URL/api/inquiries/$INQUIRY_ID" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "status": "replied"
  }')

echo "Response: $PATCH_RESPONSE"

# 6. Verify status changed
echo ""
echo "5️⃣  Verifying status changed..."
GET_UPDATED=$(curl -s -X GET "$BASE_URL/api/inquiries/$INQUIRY_ID" \
  -H "Authorization: Bearer $TOKEN")

echo "Response: $GET_UPDATED"

echo ""
echo "✅ All tests completed!"
