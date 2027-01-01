export interface Project {
  name: string;
  description: string;
  repo?: string;
  demo?: string;
}

export const projects: Project[] = [
  {
    name: 'Order of Caliban',
    description: 'This site. An Astro static site on GitHub Pages, Dark Angels green and brass, home to the servers, writing and the reading order.',
    repo: 'https://github.com/Nod53/nod53.github.io',
    demo: 'https://orderofcaliban.com/',
  },
  {
    name: 'Discord weather bot',
    description: 'A small bot running on a Raspberry Pi that posts Melbourne weather to Discord, built on Open-Meteo data.',
  },
  {
    name: 'Horus Heresy reading order',
    description: 'Twenty-one omnibuses, 243 entries, with search and a progress tracker that saves in your browser. Adapted with credit from the Horus Heresy Omnibus Project.',
    demo: 'https://orderofcaliban.com/heresy/',
  },
];
