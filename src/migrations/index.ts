import * as migration_20261226_230000_ads from './20261226_230000_ads';
import * as migration_20261208_211320_initial from './20261208_211320_initial';
import * as migration_20261208_232529_phase1_site from './20261208_232529_phase1_site';
import * as migration_20261214_140418_french_locale from './20261214_140418_french_locale';
import * as migration_20261218_222355_employer_description from './20261218_222355_employer_description';
import * as migration_20261226_180000_crm_leads from './20261226_180000_crm_leads';

export const migrations = [
  {
    up: migration_20261208_211320_initial.up,
    down: migration_20261208_211320_initial.down,
    name: '20261208_211320_initial',
  },
  {
    up: migration_20261208_232529_phase1_site.up,
    down: migration_20261208_232529_phase1_site.down,
    name: '20261208_232529_phase1_site',
  },
  {
    up: migration_20261214_140418_french_locale.up,
    down: migration_20261214_140418_french_locale.down,
    name: '20261214_140418_french_locale',
  },
  {
    up: migration_20261218_222355_employer_description.up,
    down: migration_20261218_222355_employer_description.down,
    name: '20261218_222355_employer_description'
  },
  {
    up: migration_20261226_180000_crm_leads.up,
    down: migration_20261226_180000_crm_leads.down,
    name: '20261226_180000_crm_leads',
  },
  {
    up: migration_20261226_230000_ads.up,
    down: migration_20261226_230000_ads.down,
    name: '20261226_230000_ads',
  },
];
