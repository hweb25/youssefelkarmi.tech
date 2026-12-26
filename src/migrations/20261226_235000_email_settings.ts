import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE IF NOT EXISTS "email_settings" (
    "id" serial PRIMARY KEY NOT NULL,
    "host" varchar DEFAULT 'smtp.zoho.com',
    "port" numeric DEFAULT 465,
    "user" varchar DEFAULT 'contact@youssefelkarmi.tech',
    "password_enc" varchar,
    "from_name" varchar DEFAULT 'Youssef El Karmi',
    "notify_to" varchar,
    "notify_contact" boolean DEFAULT true,
    "notify_chat" boolean DEFAULT true,
    "notify_subscriber" boolean DEFAULT true,
    "notify_download" boolean DEFAULT true,
    "auto_reply" boolean DEFAULT true,
    "welcome_subscriber" boolean DEFAULT true,
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
   );`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`DROP TABLE IF EXISTS "email_settings";`)
}
