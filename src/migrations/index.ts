import * as migration_20261208_211320_initial from './20261208_211320_initial';
import * as migration_20261208_232529_phase1_site from './20261208_232529_phase1_site';
import * as migration_20261214_140418_french_locale from './20261214_140418_french_locale';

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
    name: '20261214_140418_french_locale'
  },
];
