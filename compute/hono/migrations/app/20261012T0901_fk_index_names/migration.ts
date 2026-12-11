#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/7666300918529858e559ce372afe6d59fce5a7cc04701c16cfba73c1ebbefa75/contract';
import startContract from '../../snapshots/7666300918529858e559ce372afe6d59fce5a7cc04701c16cfba73c1ebbefa75/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/c57235b96202f2bee00e25580f2c0c323a88b723460f404f68d9c42bb5f6b9fc/contract';
import endContract from '../../snapshots/c57235b96202f2bee00e25580f2c0c323a88b723460f404f68d9c42bb5f6b9fc/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [];
  }
}

MigrationCLI.run(import.meta.url, M);
