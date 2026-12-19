/** Lines the shop owner may greet the party with when the shop opens. */
export const SHOP_GREETINGS: readonly string[] = [
  'Hello adventurers! Please browse my wares and let me know if you have any questions!',
  'Some people call this junk. Me? I call it treasure.',
  'Looking to protect yourself? Or deal some damage?',
  'So, you wish to master the arcane arts?',
  "Magic. That's what they always want. Never history. Never the secrets of the lost races. No, just little spells and enchantments.",
  'You approach as if you know us, stranger. Who are you and what do you want?',
  "I'd even buy one of your relatives, if you're looking to sell! Ha ha ha... That's a little joke.",
  'Rare trinkets and the finest oddities from all over! If there is anything you would like to purchase, let me know.',
  'Warm sands, friend. How may I serve you?',
  "There's a tranquility in magic, don't you think? It is simply energy, to be harnessed by those with the will and knowledge to do so.",
  'By the Nine! Are you... who I think you are?!',
  'I have the finest goods anywhere! Can I interest you in a stamina potion maybe? Very popular with the young men.',
  'Khajiit has wares, if you have coin.',
  "I would just like to remind everyone, once again, that Restoration is indeed a valid school of magic. It is absolutely worthy of research, despite many of the notes I've had left in my bed. And my desk. And on occasion, my meals. Anyone suggesting that Restoration is better left to the priests of the Temples, I think, is forgetting a few things. I truly hope that more care and thought is given to this subject in the future. Thank you.",
  'You lot better not be thinking of thieving from me!',
  "You try an' take anythin' without payin' and I'll have the town guard in 'ere faster than a gnome's uncle!",
  "Welcome! Feel free to browse my mystic items! But try stealing from me and you'll end up just as dead as the last bugger who tried!",
];

/** A stat block the shop owner can use if the party picks a fight. */
export interface StatBlock {
  name: string;
  challengeRating: string;
  url: string;
}

export const SHOP_OWNER_STAT_BLOCKS: readonly StatBlock[] = [
  { name: 'Commoner', challengeRating: '0', url: 'https://www.dndbeyond.com/monsters/commoner' },
  { name: 'Guard', challengeRating: '1/8', url: 'https://www.dndbeyond.com/monsters/guard' },
  { name: 'Acolyte', challengeRating: '1/4', url: 'https://www.dndbeyond.com/monsters/acolyte' },
  { name: 'Knight', challengeRating: '3', url: 'https://www.dndbeyond.com/monsters/knight' },
  { name: 'Mage', challengeRating: '6', url: 'https://www.dndbeyond.com/monsters/mage' },
];
