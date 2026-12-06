// Craftoria + Trade Theory: items turned off in this pack, kept registered.
//
// These items have no recipes, can't be placed or used, are hidden from EMI (server_scripts/TradeTheory/DisabledItems.js)
// and say so in their tooltip, for copies players already have (client_scripts/TradeTheory/DisabledItems.js).
//
// Replication stays installed because the world holds its replica ore (removing the mod would leave air pockets), and
// replica ingots make Craftoria's Infinity Cell Housing. Its matter and machines are off. Applied Replicatics only
// stores and moves Replication's matter, so all of it is off too. The replica ore, raw replica, replica ingot and their
// storage blocks stay.
//
// Reliquary's Tome of Alkahestry duplicates items. Reliquary's own switch (alkahestryTome in the [disable] section of
// config/reliquary-common.toml, set by pack.json) turns off its recipe and every alkahestry recipe.
//
// Artifacts' Everlasting Beef and Eternal Steak (the cooked beef) are infinite food. Craftoria turns them off in
// config/artifacts/items.toml, but Reliquified Artifacts stops Artifacts from reading its config files and replaces
// both with its own relic items, which can always be eaten. Refusing the right-click is what stops the eating.
global.tradetheoryDisabledItems = [
  'replication:replicator',
  'replication:identification_chamber',
  'replication:disintegrator',
  'replication:matter_tank',
  'replication:creative_matter_tank',
  'replication:chip_storage',
  'replication:replication_terminal',
  'replication:matter_network_pipe',
  'replication:memory_chip',
  'replication:creative_memory_chip',
  'replication:matter_blueprint',
  'replication:replicator_enclosure',
  'replication:replicator_motor',
  'apprep:replication_connector',
  'apprep:matter_cell_housing',
  'apprep:mega_matter_cell_housing',
  'apprep:matter_cell_1k',
  'apprep:matter_cell_4k',
  'apprep:matter_cell_16k',
  'apprep:matter_cell_64k',
  'apprep:matter_cell_256k',
  'apprep:matter_cell_1m',
  'apprep:matter_cell_4m',
  'apprep:matter_cell_16m',
  'apprep:matter_cell_64m',
  'apprep:matter_cell_256m',
  'apprep:sky_replica_ingot',
  'apprep:sky_replica_block',
  'reliquary:alkahestry_tome',
  'artifacts:everlasting_beef',
  'artifacts:eternal_steak',
];
