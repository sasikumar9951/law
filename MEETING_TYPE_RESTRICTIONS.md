# Meeting Type Restrictions Implementation Guide

## Overview
This implementation adds client-side meeting type restrictions for Daily.co meetings. When creating a meeting, you can now specify whether it's an **Audio Call**, **Video Call**, or **Both**.

## Features Implemented

### 1. Database Schema Update
- Added `MeetingType` enum to Prisma schema
- Added `meetingType` field to `CaseMeeting` model
- Enum values: `AUDIO`, `VIDEO`, `BOTH` (stored in database)
- Default: `BOTH`
- API interfaces use lowercase: `"audio"`, `"video"`, `"both"`

### 2. API Endpoints

#### Create/Update Meeting with Type
**POST** `/api/admin/cases/[id]/meetings`

Request:
```json
{
  "linkOrNumber": "https://daily.co/...",
  "startTime": "2026-02-07T22:30:00",
  "endTime": "2026-02-07T22:37:00",
  "duration": 7,
  "meetingType": "audio",
  "meetingName": "consultation-call",
  "meetingNotes": "Initial consultation"
}
```

Response:
```json
{
  "success": true,
  "data": {
    "id": "meeting-123",
    "linkOrNumber": "https://daily.co/...",
    "startTime": "2026-02-07T22:30:00.000Z",
    "endTime": "2026-02-07T22:37:00.000Z",
    "duration": 7,
    "meetingType": "audio",
    "meetingName": "consultation-call",
    "meetingNotes": "Initial consultation",
    "caseId": "case-123",
    "createdAt": "2026-02-07T12:00:00.000Z",
    "updatedAt": "2026-02-07T12:00:00.000Z"
  },
  "message": "Meeting created successfully"
}
```

#### Retrieve Meetings with Type
**GET** `/api/admin/cases/[id]/meetings`

Response includes `meetingType` (lowercase string) for each meeting.

#### Get Meeting Details by Link
**GET** `/api/meetings/details?link=<meetingLink>`

Response:
```json
{
  "success": true,
  "data": {
    "id": "meeting-123",
    "meetingType": "audio",
    "meetingName": "consultation-call",
    "startTime": "2026-02-07T22:30:00.000Z",
    "endTime": "2026-02-07T22:37:00.000Z",
    "duration": 7,
    "caseId": "case-123",
    "customerName": "John Doe"
  }
}
```

### 3. Client-Side Hook

#### `useMeetingRestrictions` Hook
A custom React hook to fetch and enforce meeting type restrictions.

**Usage:**
```tsx
import { useMeetingRestrictions } from "@/hooks/use-meeting-restrictions";

export function MeetingComponent() {
  const { 
    meetingDetails, 
    isLoading, 
    error, 
    canUseVideo, 
    canUseAudio,
    isAudioOnly 
  } = useMeetingRestrictions({
    meetingLink: "https://daily.co/your-meeting-room",
    auto: true // Fetch automatically on mount
  });

  if (isLoading) return <div>Loading meeting settings...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2>{meetingDetails?.meetingName}</h2>
      
      {/* Hide video controls if audio only */}
      {!isAudioOnly() && (
        <button>Enable Video</button>
      )}
      
      {canUseAudio() && (
        <button>Mute/Unmute Audio</button>
      )}
    </div>
  );
}
```

#### Hook Helper Functions
- `canUseVideo()` - Returns true if video is allowed
- `canUseAudio()` - Returns true if audio is allowed
- `isAudioOnly()` - Returns true if meeting is audio-only
- `isVideoOnly()` - Returns true if meeting is video-only

### 4. Admin Dashboard Updates
- Meeting view modal now displays the meeting type with an icon
- Icons: 📱 (Audio), 📹 (Video), 📱📹 (Both)

### 5. Meeting Modal UI
- The "Schedule New Meeting" dialog has meeting type selection (Audio Call, Video Call, Both)
- Meeting type is automatically passed to the API when creating a meeting
- Type is converted from lowercase API values to uppercase enum values for database storage

## How It Works

### For Admins (Creating Meetings)
1. Open "Schedule New Meeting" dialog
2. Select meeting type:
   - **Audio Call**: Audio-only meeting (video disabled)
   - **Video Call**: Video-only meeting (audio disabled)
   - **Both**: Audio and video both enabled
3. Generate the meeting link
4. Send to participants
5. The meeting type is stored in the database (enum: AUDIO, VIDEO, BOTH)

### For Clients (Joining Meetings)
1. Client receives the meeting link
2. When joining, the UI fetches meeting details via `/api/meetings/details?link=<link>`
3. API returns meeting type in lowercase: `"audio"`, `"video"`, or `"both"`
4. Based on `meetingType`:
   - **audio**: Video controls are hidden/disabled
   - **video**: Audio controls are hidden/disabled
   - **both**: All controls are available

## Technical Details

### Type Conversion
- **API Interface**: Uses lowercase union type `"audio" | "video" | "both"`
- **Database**: Uses uppercase enum `AUDIO | VIDEO | BOTH`
- **Conversion**: Happens automatically in API route handlers
  - Request: `"audio"` → Enum: `AUDIO` (sent to database)
  - Response: Enum: `AUDIO` → String: `"audio"` (sent to client)

### Database Changes
```prisma
enum MeetingType {
  AUDIO
  VIDEO
  BOTH
}

model CaseMeeting {
  id           String       @id @default(cuid())
  linkOrNumber String?
  startTime    DateTime?
  endTime      DateTime?
  duration     Int?
  meetingNotes String?
  meetingName  String?
  meetingType  MeetingType  @default(BOTH)
  caseId       String
  case         Case         @relation(fields: [caseId], references: [id], onDelete: Cascade)
  createdAt    DateTime     @default(now())
  updatedAt    DateTime     @updatedAt
}
```

## Implementation in Your Components

### In Meeting Room Component
```tsx
"use client";

import { useMeetingRestrictions } from "@/hooks/use-meeting-restrictions";

export function MeetingRoom({ meetingLink }: { meetingLink: string }) {
  const { 
    meetingDetails, 
    isLoading, 
    canUseVideo, 
    canUseAudio,
    isAudioOnly 
  } = useMeetingRestrictions({ meetingLink });

  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="meeting-container">
      <DailyIframe url={meetingLink} />
      
      {/* Custom Control Panel */}
      <div className="controls">
        {!isAudioOnly() && (
          <button className="control-btn">
            {canUseVideo() ? "📹 Video" : "Video Disabled"}
          </button>
        )}
        
        {canUseAudio() && (
          <button className="control-btn">🔊 Audio</button>
        )}
      </div>
    </div>
  );
}
```

## Daily.co Configuration

### What's Being Set
```typescript
properties: {
  start_video_off: true,        // Video starts off
  start_audio_off: false,       // Audio starts on
  nbf: timestamp,               // Not before (start time)
  exp: timestamp,               // Expires (end time)
  eject_after_elapsed: seconds  // Auto-eject after duration
}
```

### Meeting Type Handling
- **Audio meetings**: `start_video_off: true` - Participants must keep video off
- **Video meetings**: Both audio and video can be enabled
- **Both**: All capabilities available

## Installation & Migration

### 1. Update Prisma Schema
The schema is already updated with the `MeetingType` enum and updated `CaseMeeting` model.

### 2. Run Database Migration
```bash
npx prisma migrate dev --name add_meeting_type_enum
```

This will:
- Create the `MeetingType` enum in PostgreSQL
- Update the `CaseMeeting` table to use the enum
- Keep existing data (defaults to `BOTH` if needed)

### 3. Regenerate Prisma Client
```bash
npx prisma generate
```

### 4. (Optional) Seed Default Values
If you have existing meetings without a type, they default to `BOTH`:
```bash
npx prisma db seed
```

## Testing

### Test Audio Meeting
```bash
curl -X POST http://localhost:3000/api/admin/cases/caseId/meetings \
  -H "Content-Type: application/json" \
  -d '{
    "linkOrNumber": "https://daily.co/test-room",
    "startTime": "2026-02-07T22:30:00",
    "endTime": "2026-02-07T22:37:00",
    "duration": 7,
    "meetingType": "audio"
  }'
```

### Fetch Meeting Details
```bash
curl "http://localhost:3000/api/meetings/details?link=test-room"
```

### Verify Type in Response
```bash
curl "http://localhost:3000/api/admin/cases/caseId/meetings" | jq '.data[0].meetingType'
# Output: "audio" (lowercase string)
```

## TypeScript Types

### Type Definitions
```typescript
// API request/response type (lowercase)
type MeetingTypeAPI = "audio" | "video" | "both";

// Prisma model (uppercase enum)
type MeetingTypeDB = "AUDIO" | "VIDEO" | "BOTH";

// Combined for client use
interface CaseMeeting {
  meetingType?: "audio" | "video" | "both";
  // ... other fields
}
```

## Troubleshooting

### "Unknown enum value" error
- Ensure Prisma was regenerated: `npx prisma generate`
- Check that the enum values are uppercase in the database
- Verify the API is converting lowercase → uppercase before saving

### "meetingType is not assignable" TypeScript error
- Clear `node_modules/.prisma` folder
- Regenerate client: `npx prisma generate`
- Rebuild the project

### Existing meetings have no meetingType
- They default to `BOTH` in the database
- API responses will show `"both"`

## Future Enhancements
1. Add server-side validation in Daily.co webhook to prevent restriction bypassing
2. Implement user role-based restrictions (e.g., only lawyer can enable video)
3. Add meeting recording restrictions based on type
4. Create separate meeting templates for different types
5. Add analytics for meeting type usage
