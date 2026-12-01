// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  mammal: { n: "Mammals", count: 929, min: 40, person: 0, f: ["Parent group", "Conservation status", "Native to"] },
  bird: { n: "Birds", count: 1308, min: 40, person: 0, f: ["Parent group", "Conservation status", "Native to"] },
  reptile: { n: "Reptiles", count: 2361, min: 30, person: 0, f: ["Parent group", "Conservation status", "Native to"] },
  amphibian: { n: "Amphibians", count: 200, min: 25, person: 0, f: ["Parent group", "Conservation status", "Native to"] },
  fish: { n: "Fish and sharks", count: 703, min: 30, person: 0, f: ["Parent group", "Conservation status", "Native to"] }
};
