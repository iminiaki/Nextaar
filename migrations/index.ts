import * as migration_20260725_160330_init from './20260725_160330_init';
import * as migration_20261129_132909_add_leads_subscribers from './20261129_132909_add_leads_subscribers';
import * as migration_20261130_214338_unlocalize_posts_categories from './20261130_214338_unlocalize_posts_categories';

export const migrations = [
  {
    up: migration_20260725_160330_init.up,
    down: migration_20260725_160330_init.down,
    name: '20260725_160330_init',
  },
  {
    up: migration_20261129_132909_add_leads_subscribers.up,
    down: migration_20261129_132909_add_leads_subscribers.down,
    name: '20261129_132909_add_leads_subscribers',
  },
  {
    up: migration_20261130_214338_unlocalize_posts_categories.up,
    down: migration_20261130_214338_unlocalize_posts_categories.down,
    name: '20261130_214338_unlocalize_posts_categories'
  },
];
