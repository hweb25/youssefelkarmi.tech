import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "leads" ADD COLUMN IF NOT EXISTS "source" varchar DEFAULT 'contact-form';
   ALTER TABLE "leads" ADD COLUMN IF NOT EXISTS "wants_call" boolean DEFAULT false;
   ALTER TABLE "leads" ADD COLUMN IF NOT EXISTS "meeting_at" timestamp(3) with time zone;
   ALTER TABLE "leads" ADD COLUMN IF NOT EXISTS "ai_reply" varchar;
   ALTER TABLE "leads" ADD COLUMN IF NOT EXISTS "ai_replied_at" timestamp(3) with time zone;
   ALTER TABLE "leads" ADD COLUMN IF NOT EXISTS "transcript" jsonb;
   ALTER TABLE "leads" ADD COLUMN IF NOT EXISTS "notes" varchar;`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "leads" DROP COLUMN IF EXISTS "source";
   ALTER TABLE "leads" DROP COLUMN IF EXISTS "wants_call";
   ALTER TABLE "leads" DROP COLUMN IF EXISTS "meeting_at";
   ALTER TABLE "leads" DROP COLUMN IF EXISTS "ai_reply";
   ALTER TABLE "leads" DROP COLUMN IF EXISTS "ai_replied_at";
   ALTER TABLE "leads" DROP COLUMN IF EXISTS "transcript";
   ALTER TABLE "leads" DROP COLUMN IF EXISTS "notes";`)
}
