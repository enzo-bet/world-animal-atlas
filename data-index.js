// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  mammal: { n: "Mammals", count: 929, min: 40, person: 0, f: ["Parent group", "Conservation status", "Native to"] },
  bird: { n: "Birds", count: 1308, min: 40, person: 0, f: ["Parent group", "Conservation status", "Native to"] },
  reptile: { n: "Reptiles", count: 2361, min: 30, person: 0, f: ["Parent group", "Conservation status", "Native to"] },
  amphibian: { n: "Amphibians", count: 200, min: 25, person: 0, f: ["Parent group", "Conservation status", "Native to"] },
  fish: { n: "Fish and sharks", count: 703, min: 30, person: 0, f: ["Parent group", "Conservation status", "Native to"] },
  seacreature: { n: "Molluscs and crustaceans", count: 213, min: 25, person: 0, f: ["Parent group", "Conservation status", "Native to"] },
  spider: { n: "Spiders, scorpions and other arachnids", count: 113, min: 25, person: 0, f: ["Parent group", "Conservation status", "Native to"] },
  dogbreed: { n: "Dog breeds", count: 454, min: 12, person: 0, f: ["Group", "Recognised by"] },
  catbreed: { n: "Cat breeds", count: 94, min: 8, person: 0, f: ["Group"] },
  horsebreed: { n: "Horse breeds", count: 164, min: 10, person: 0, f: ["Group"] },
  farmbreed: { n: "Farm animal breeds", count: 134, min: 10, person: 0, f: ["Group"] },
  individual: { n: "Famous animals", count: 2286, min: 3, person: 0, f: ["Owner", "Known for", "Species", "Died"] },
  zoo: { n: "Zoos and aquariums", count: 136, min: 12, person: 0, f: ["City"] },
  mascot: { n: "Mascots", count: 30, min: 6, person: 0, f: ["Mascot of"] },
  fictionalanimal: { n: "Fictional animals", count: 119, min: 6, person: 0, f: ["Creator", "Appears in", "Franchise"] },
  monster: { n: "Monsters and fictional creatures", count: 88, min: 6, person: 0, f: ["Creator", "Appears in", "Franchise"] }
};
