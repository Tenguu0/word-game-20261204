// echo-chains.js — the word chains Echo Chain plays.
// One chain is 12 clue/answer links. The twist lives here: the last
// letter of each answer is the first letter of the next answer, so
// every link constrains the one after it. Three chains, one per game.
export const CHAINS = [
  {
    name: "First Echo",
    links: [
      { clue: "A fruit that keeps the doctor away", answer: "APPLE" },
      { clue: "Bird of prey, symbol of freedom", answer: "EAGLE" },
      { clue: "Slippery snake-like fish", answer: "EEL" },
      { clue: "King of the jungle", answer: "LION" },
      { clue: "When the stars come out", answer: "NIGHT" },
      { clue: "Striped big cat", answer: "TIGER" },
      { clue: "Arc of colours after the rain", answer: "RAINBOW" },
      { clue: "Howls at the moon", answer: "WOLF" },
      { clue: "Clever orange animal", answer: "FOX" },
      { clue: "Hospital picture of your bones", answer: "XRAY" },
      { clue: "Shaggy mountain ox", answer: "YAK" },
      { clue: "Flies on a string in the wind", answer: "KITE" },
    ],
  },
  {
    name: "Field Echo",
    links: [
      { clue: "The star that lights the day", answer: "SUN" },
      { clue: "Birds build one from twigs", answer: "NEST" },
      { clue: "Grows leaves and drops them in autumn", answer: "TREE" },
      { clue: "The planet we live on", answer: "EARTH" },
      { clue: "Rides across the field", answer: "HORSE" },
      { clue: "Hatches into a chick", answer: "EGG" },
      { clue: "Small purple fruit in a bunch", answer: "GRAPE" },
      { clue: "Biggest animal on land", answer: "ELEPHANT" },
      { clue: "A flame you can carry", answer: "TORCH" },
      { clue: "Bees make it, sweet and golden", answer: "HONEY" },
      { clue: "Knitters wind it into a ball", answer: "YARN" },
      { clue: "The middle of the day", answer: "NOON" },
    ],
  },
  {
    name: "Night Echo",
    links: [
      { clue: "Shines in the night sky", answer: "MOON" },
      { clue: "You smell with it", answer: "NOSE" },
      { clue: "A sound that comes back to you", answer: "ECHO" },
      { clue: "Vast salty water", answer: "OCEAN" },
      { clue: "Hammer it into wood", answer: "NAIL" },
      { clue: "Lights a dark room", answer: "LAMP" },
      { clue: "Green fruit, sweet and soft", answer: "PEAR" },
      { clue: "Flows down to the sea", answer: "RIVER" },
      { clue: "Flower with thorns", answer: "ROSE" },
      { clue: "Purple vegetable, long and glossy", answer: "EGGPLANT" },
      { clue: "Spring flower from Holland", answer: "TULIP" },
      { clue: "Eighty-eight keys that make music", answer: "PIANO" },
    ],
  },
];

// The letter a link must start with: the last letter of the link
// before it. The first link of a chain may start with any letter.
export function requiredLetter(chain, index) {
  if (index === 0) return null;
  return chain.links[index - 1].answer.slice(-1);
}

// A chain is sound when every link after the first starts with the
// previous link's last letter. Checked at boot so a typo in the data
// can never ship a broken round.
export function chainIsSound(chain) {
  return chain.links.every((link, i) => {
    if (i === 0) return true;
    return link.answer.startsWith(chain.links[i - 1].answer.slice(-1));
  });
}
