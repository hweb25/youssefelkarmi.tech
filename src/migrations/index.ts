import * as migration_20261208_211320_initial from './20261208_211320_initial';

export const migrations = [
  {
    up: migration_20261208_211320_initial.up,
    down: migration_20261208_211320_initial.down,
    name: '20261208_211320_initial'
  },
];
