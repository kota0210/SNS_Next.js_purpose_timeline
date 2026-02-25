-- CreateEnum
CREATE TYPE "PostPurpose" AS ENUM ('WORK', 'STUDY', 'HOBBY');

-- AlterTable
ALTER TABLE "Post" ADD COLUMN     "purpose" "PostPurpose";
