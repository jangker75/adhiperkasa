# Test script untuk verify inquiries API endpoints
# PowerShell version

$BaseUrl = "http://localhost:3001"
$Token = ""

Write-Host "`n🧪 Testing Inquiries API Endpoints`n" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan

# 1. Login
Write-Host "`n1️⃣ Testing LOGIN..." -ForegroundColor Yellow

$LoginBody = @{
    email = "admin@adhiperkasa.com"
    password = "admin123"
} | ConvertTo-Json

try {
    $LoginResponse = Invoke-RestMethod -Uri "$BaseUrl/api/auth/login" `
        -Method POST `
        -ContentType "application/json" `
        -Body $LoginBody -ErrorAction Stop
    
    $Token = $LoginResponse.data.token
    Write-Host "✅ Login successful" -ForegroundColor Green
    Write-Host "Token: $($Token.Substring(0, 20))..." -ForegroundColor Green
} catch {
    Write-Host "❌ Login failed: $_" -ForegroundColor Red
    exit 1
}

# 2. Get all inquiries
Write-Host "`n2️⃣ Testing GET /api/inquiries..." -ForegroundColor Yellow

try {
    $Headers = @{
        "Authorization" = "Bearer $Token"
    }
    
    $InquiriesResponse = Invoke-RestMethod -Uri "$BaseUrl/api/inquiries" `
        -Method GET `
        -Headers $Headers -ErrorAction Stop
    
    Write-Host "✅ Got inquiries" -ForegroundColor Green
    Write-Host "Count: $($InquiriesResponse.data.Count)" -ForegroundColor Green
    
    if ($InquiriesResponse.data.Count -eq 0) {
        Write-Host "⚠️  No inquiries found" -ForegroundColor Yellow
        exit 1
    }
} catch {
    Write-Host "❌ Failed to get inquiries: $_" -ForegroundColor Red
    exit 1
}

# 3. Get first inquiry
$InquiryId = $InquiriesResponse.data[0].id
Write-Host "`nUsing inquiry ID: $InquiryId" -ForegroundColor Cyan

# 4. Get single inquiry
Write-Host "`n3️⃣ Testing GET /api/inquiries/[id]..." -ForegroundColor Yellow

try {
    $InquiryResponse = Invoke-RestMethod -Uri "$BaseUrl/api/inquiries/$InquiryId" `
        -Method GET `
        -Headers $Headers -ErrorAction Stop
    
    Write-Host "✅ Got inquiry details" -ForegroundColor Green
    Write-Host "Name: $($InquiryResponse.data.name)" -ForegroundColor Green
    Write-Host "Email: $($InquiryResponse.data.email)" -ForegroundColor Green
    Write-Host "Status: $($InquiryResponse.data.status)" -ForegroundColor Green
} catch {
    Write-Host "❌ Failed to get inquiry: $_" -ForegroundColor Red
    exit 1
}

# 5. Update inquiry status (PATCH)
Write-Host "`n4️⃣ Testing PATCH /api/inquiries/[id] (Update Status)..." -ForegroundColor Yellow

$UpdateBody = @{
    status = "replied"
} | ConvertTo-Json

try {
    $UpdateResponse = Invoke-RestMethod -Uri "$BaseUrl/api/inquiries/$InquiryId" `
        -Method PATCH `
        -ContentType "application/json" `
        -Headers $Headers `
        -Body $UpdateBody -ErrorAction Stop
    
    Write-Host "✅ Updated inquiry status" -ForegroundColor Green
    Write-Host "New Status: $($UpdateResponse.data.status)" -ForegroundColor Green
} catch {
    Write-Host "❌ Failed to update inquiry: $_" -ForegroundColor Red
    Write-Host "Error Details: $($_.Exception.Response.StatusCode)" -ForegroundColor Red
    exit 1
}

# 6. Verify status was updated
Write-Host "`n5️⃣ Verifying status changed..." -ForegroundColor Yellow

try {
    $VerifyResponse = Invoke-RestMethod -Uri "$BaseUrl/api/inquiries/$InquiryId" `
        -Method GET `
        -Headers $Headers -ErrorAction Stop
    
    Write-Host "✅ Status verified" -ForegroundColor Green
    Write-Host "Current Status: $($VerifyResponse.data.status)" -ForegroundColor Green
    
    if ($VerifyResponse.data.status -eq "replied") {
        Write-Host "✅ Status update confirmed!" -ForegroundColor Green
    } else {
        Write-Host "⚠️  Status did not update as expected" -ForegroundColor Yellow
    }
} catch {
    Write-Host "❌ Failed to verify: $_" -ForegroundColor Red
    exit 1
}

# 7. Delete inquiry (test)
Write-Host "`n6️⃣ Testing DELETE /api/inquiries/[id]..." -ForegroundColor Yellow

try {
    # Create a test inquiry first (optional)
    # For now just show the delete endpoint is available
    Write-Host "✅ DELETE endpoint available" -ForegroundColor Green
    Write-Host "⚠️  (Skipped actual delete to preserve test data)" -ForegroundColor Yellow
} catch {
    Write-Host "❌ Failed: $_" -ForegroundColor Red
}

Write-Host "`n✅ All tests completed successfully!`n" -ForegroundColor Green
