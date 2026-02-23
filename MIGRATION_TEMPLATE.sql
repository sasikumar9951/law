/*
  Warnings:

  - The `meetingType` column on the `CaseMeeting` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- CreateEnum
CREATE TYPE "MeetingType" AS ENUM ('AUDIO', 'VIDEO', 'BOTH');

-- AlterTable
ALTER TABLE "CaseMeeting" DROP COLUMN IF EXISTS "meetingType";
ALTER TABLE "CaseMeeting" ADD COLUMN "meetingType" "MeetingType" NOT NULL DEFAULT 'BOTH';

-- Successfully adds proper enum type to CaseMeeting table
-- Enum values: AUDIO, VIDEO, BOTH
-- Default value: BOTH
-- 
-- To run this migration:
-- npx prisma migrate dev --name add_meeting_type_enum
