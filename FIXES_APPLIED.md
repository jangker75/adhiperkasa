# Fixes Applied to Inquiries Management

## 🐛 Issues Fixed

### Issue 1: Status String Casing Mismatch
**Problem:** Frontend was sending lowercase status strings (`"read"`, `"replied"`, `"archived"`) but API expected UPPERCASE (`"READ"`, `"REPLIED"`, `"ARCHIVED"`)

**Files Changed:**
- `/app/admin/inquiries/page.tsx`

**Changes Made:**
1. Line 157: Changed `"read"` → `"READ"` in handleViewDetails (REMOVED - see issue 2)
2. Line 169: Changed `"archived"` → `"ARCHIVED"` in handleArchive
3. Line 188: Changed `"replied"` → `"REPLIED"` in handleSendReply

**Status Values (Case-Sensitive):**
- NEW - New inquiry (default)
- READ - User viewed the inquiry
- REPLIED - Admin replied to the inquiry
- ARCHIVED - Inquiry archived (not deleted)

### Issue 2: Auto-Mark-as-Read Closes Modal
**Problem:** In `handleViewDetails`, calling `updateMutation.mutate()` to mark as read would trigger `onSuccess` callback which calls `setShowDetailModal(false)`, closing the modal immediately after opening it.

**Solution:** 
- Removed the updateMutation call from handleViewDetails
- API GET endpoint (`/api/inquiries/[id]`) already auto-marks as READ
- Modal now stays open for user to read details

**Changes Made:**
- Line 154-157: Removed the updateMutation.mutate() call
- Simplified handleViewDetails to just set modal state

## ✅ Verification Steps

1. **Build Status**
   ```bash
   npm run build
   # Result: ✅ SUCCESS (exit code 0)
   ```

2. **Test View Details**
   - Go to `/admin/inquiries`
   - Click View Details on any inquiry
   - ✅ Modal should open WITHOUT error
   - ✅ Modal should STAY OPEN
   - ✅ Status should automatically update to READ (if was NEW)

3. **Test Send Reply**
   - From detail modal or dropdown menu
   - Enter reply message
   - Click "Send Reply"
   - ✅ Status should update to "REPLIED"
   - ✅ Modal should close
   - ✅ No error toast

4. **Test Archive**
   - Click Archive from dropdown
   - ✅ Status should update to "ARCHIVED"
   - ✅ No error toast

5. **Test Delete**
   - Click Delete from dropdown
   - Confirm in alert dialog
   - ✅ Inquiry should be deleted
   - ✅ No error toast

## 📝 API Endpoint Verification

### PATCH /api/inquiries/[id] - Update Status
**Request:**
```json
{
  "status": "READ"
}
```

**Valid Status Values:**
- "NEW"
- "READ"
- "REPLIED"
- "ARCHIVED"

**Note:** Status is case-sensitive. Must be UPPERCASE.

### GET /api/inquiries/[id] - Get Single Inquiry
**Auto-Behavior:**
- If inquiry status is "NEW", it automatically updates to "READ"
- Returns lowercase status in response for display

## 🚀 Current Status

- ✅ Build: SUCCESS
- ✅ Server: Running on port 3001
- ✅ Code fixes: Applied
- ⏳ Testing: Ready (open browser and test)

## 🔍 Files Changed

1. `/app/admin/inquiries/page.tsx` - Frontend fixes
   - Removed auto-mark-as-read mutation from handleViewDetails
   - Fixed status string casing (archived, replied)

2. `/app/api/inquiries/[id]/route.ts` - No changes (already correct)

## 💡 Key Learnings

1. **Always match API expectations** - Frontend and backend status handling must align
2. **Side effects in callbacks** - updateMutation.onSuccess was closing modal unexpectedly
3. **Let API handle state transitions** - GET endpoint can auto-mark as read, no need for separate mutation
