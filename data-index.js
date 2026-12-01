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
  individual: { n: "Famous animals", count: 484, min: 6, person: 0, f: ["Owner", "Known for"] },
  zoo: { n: "Zoos and aquariums", count: 136, min: 12, person: 0, f: ["City"] },
  cryptid: { n: "Cryptids", count: 68, min: 4, person: 0, f: ["Region", "From"] },
  legend: { n: "Legendary creatures", count: 229, min: 8, person: 0, f: ["From", "Culture"] },
  demon: { n: "Demons and spirits", count: 73, min: 10, person: 0, f: ["From", "Religion"] }
};
