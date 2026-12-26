import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_settings" ADD COLUMN IF NOT EXISTS "ads_enabled" boolean DEFAULT false;
   ALTER TABLE "site_settings" ADD COLUMN IF NOT EXISTS "ads_client" varchar;
   ALTER TABLE "site_settings" ADD COLUMN IF NOT EXISTS "ads_post_top" varchar;
   ALTER TABLE "site_settings" ADD COLUMN IF NOT EXISTS "ads_post_middle" varchar;
   ALTER TABLE "site_settings" ADD COLUMN IF NOT EXISTS "ads_post_end" varchar;
   ALTER TABLE "site_settings" ADD COLUMN IF NOT EXISTS "ads_post_sidebar" varchar;
   ALTER TABLE "site_settings" ADD COLUMN IF NOT EXISTS "ads_list_middle" varchar;
   ALTER TABLE "site_settings" ADD COLUMN IF NOT EXISTS "ads_list_bottom" varchar;`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_settings" DROP COLUMN IF EXISTS "ads_enabled";
   ALTER TABLE "site_settings" DROP COLUMN IF EXISTS "ads_client";
   ALTER TABLE "site_settings" DROP COLUMN IF EXISTS "ads_post_top";
   ALTER TABLE "site_settings" DROP COLUMN IF EXISTS "ads_post_middle";
   ALTER TABLE "site_settings" DROP COLUMN IF EXISTS "ads_post_end";
   ALTER TABLE "site_settings" DROP COLUMN IF EXISTS "ads_post_sidebar";
   ALTER TABLE "site_settings" DROP COLUMN IF EXISTS "ads_list_middle";
   ALTER TABLE "site_settings" DROP COLUMN IF EXISTS "ads_list_bottom";`)
}
