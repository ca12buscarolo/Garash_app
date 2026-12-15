ALTER TABLE "profiles" RENAME COLUMN "role" TO "roles";

ALTER TABLE "profiles"
ALTER COLUMN "roles" TYPE "role"[]
USING ARRAY["roles"];

ALTER TABLE "profiles"
ALTER COLUMN "roles" SET DEFAULT ARRAY['listener'::"role"];
