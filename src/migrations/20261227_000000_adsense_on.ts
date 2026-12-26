import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/** Fills in the owner's AdSense publisher ID and turns ads on, unless an ID was already saved in the dashboard. */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   UPDATE "site_settings" SET "ads_client" = 'ca-pub-5934569920514953', "ads_enabled" = true
   WHERE coalesce("ads_client", '') = '';`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   UPDATE "site_settings" SET "ads_client" = NULL, "ads_enabled" = false WHERE "ads_client" = 'ca-pub-5934569920514953';`)
}
