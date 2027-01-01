// Add a game by adding one object here. The Servers page and home page update automatically.
// Ports below are each game's defaults. Change them to match your setup.
// status: 'minecraft' shows live online/offline + player count. 'none' shows no live status.

export interface Server {
  game: string;
  host: string;
  port?: number;      // leave out if players don't need to type one (e.g. Minecraft on 25565)
  status: 'minecraft' | 'none';
  blurb: string;
  rules?: string[];
}

export const servers: Server[] = [
  {
    game: 'Palworld',
    host: 'palworld.orderofcaliban.com',
    port: 8211,
    status: 'none',
    blurb: 'Palworld dedicated server. Grab the address, join in game, bring a Pal you are proud of.',
    rules: ['Be decent to other players.'],
  },
  {
    game: 'Minecraft',
    host: 'minecraft.orderofcaliban.com',
    port: 19132,
    status: 'minecraft',
    blurb: 'Minecraft Bedrock server. Add it in game with the address and port above. The board shows live status and player count for this one.',
    rules: ['Be decent to other players.'],
  },
  {
    game: 'Valheim',
    host: 'valheim.orderofcaliban.com',
    port: 2456,
    status: 'none',
    blurb: 'Valheim dedicated server. Vikings, boats, and at least one longhouse that took too long.',
    rules: ['Be decent to other players.'],
  },
  {
    game: 'Terraria',
    host: 'terraria.orderofcaliban.com',
    port: 7777,
    status: 'none',
    blurb: 'Terraria dedicated server. Dig, build, and try not to summon anything you cannot kill.',
    rules: ['Be decent to other players.'],
  },
];

export const address = (s: Server) => (s.port ? `${s.host}:${s.port}` : s.host);
