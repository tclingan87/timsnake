// TimSnake question bank.
// Each realm has questions at difficulty 1 (easy) to 6 (brutal).
// The first answer in `a` is always the correct one; the game shuffles them.
// The Pancreas Lair pulls questions from all four banks.
window.TS_QUESTIONS = {
  // Pixel Plains: video games
  pixel: {
    1: [
      { q: "What color is Sonic the Hedgehog?", a: ["Blue", "Red", "Green", "Yellow"] },
      { q: "In Minecraft, which green mob sneaks up on you and explodes?", a: ["Creeper", "Zombie", "Enderman", "Skeleton"] },
      { q: "What does Mario eat to grow bigger?", a: ["A Super Mushroom", "A Fire Flower", "A Super Star", "A banana"] },
      { q: "Which company makes the Switch game console?", a: ["Nintendo", "Sony", "Microsoft", "Sega"] }
    ],
    2: [
      { q: "What is the name of Mario’s brother?", a: ["Luigi", "Wario", "Toad", "Yoshi"] },
      { q: "In Tetris, what disappears when you fill it completely with blocks?", a: ["A horizontal row", "A column", "The whole board", "Every block of one color"] },
      { q: "Who is the hero you play as in The Legend of Zelda games?", a: ["Link", "Zelda", "Ganon", "Epona"] },
      { q: "Which villain keeps kidnapping Princess Peach?", a: ["Bowser", "Ganondorf", "Dr. Robotnik", "King Dedede"] }
    ],
    3: [
      { q: "In Fortnite, what do players jump out of at the start of a match?", a: ["The Battle Bus", "The Battle Blimp", "The Party Plane", "The Sky Taxi"] },
      { q: "Master Chief is the hero of which game series?", a: ["Halo", "Call of Duty", "Destiny", "Gears of War"] },
      { q: "Which round yellow character eats dots while ghosts chase him?", a: ["Pac-Man", "Kirby", "Q*bert", "Dig Dug"] },
      { q: "In Minecraft, which block do you need to build a Nether portal?", a: ["Obsidian", "Diamond", "Netherrack", "Cobblestone"] }
    ],
    4: [
      { q: "What is the kingdom called in most Legend of Zelda games?", a: ["Hyrule", "Tamriel", "Mushroom Kingdom", "Azeroth"] },
      { q: "Which company created Sonic the Hedgehog?", a: ["Sega", "Nintendo", "Capcom", "Atari"] },
      { q: "What was Mario called in his very first game, Donkey Kong (1981)?", a: ["Jumpman", "Plumber Pete", "Mr. Video", "Super Guy"] },
      { q: "In Zelda: Breath of the Wild, what evil force is Link trying to defeat?", a: ["Calamity Ganon", "Majora", "Vaati", "Dark Link"] }
    ],
    5: [
      { q: "Which 1972 arcade game is often called the first big video game hit?", a: ["Pong", "Space Invaders", "Asteroids", "Pac-Man"] },
      { q: "Which video game company started out in 1889 making playing cards?", a: ["Nintendo", "Sega", "Sony", "Konami"] },
      { q: "Who created Minecraft?", a: ["Markus “Notch” Persson", "Gabe Newell", "Hideo Kojima", "Todd Howard"] },
      { q: "In Halo, what is the name of the AI who helps Master Chief?", a: ["Cortana", "GLaDOS", "EDI", "HAL"] }
    ],
    6: [
      { q: "Which game designer created both Mario and The Legend of Zelda?", a: ["Shigeru Miyamoto", "Hideo Kojima", "Satoru Iwata", "Yuji Naka"] },
      { q: "In Zelda: Ocarina of Time, what is the name of Link’s fairy partner?", a: ["Navi", "Tatl", "Midna", "Fi"] },
      { q: "How many worlds are in the original Super Mario Bros. (1985)?", a: ["8", "6", "10", "12"] },
      { q: "What is the name of the bounty hunter hero of the Metroid series?", a: ["Samus Aran", "Fox McCloud", "Captain Falcon", "Pit"] }
    ]
  },

  // Monster Meadow: Pokémon
  monster: {
    1: [
      { q: "What type of Pokémon is Pikachu?", a: ["Electric", "Fire", "Water", "Grass"] },
      { q: "What do trainers throw to catch a wild Pokémon?", a: ["A Poké Ball", "A net", "A lasso", "A Pokédex"] },
      { q: "Who is Ash’s best Pokémon buddy in the cartoon?", a: ["Pikachu", "Charmander", "Squirtle", "Togepi"] },
      { q: "Which of these is a Fire-type starter Pokémon?", a: ["Charmander", "Bulbasaur", "Squirtle", "Pidgey"] }
    ],
    2: [
      { q: "What does Charmander evolve into?", a: ["Charmeleon", "Charizard", "Vulpix", "Growlithe"] },
      { q: "Which Pokémon sings a song that puts everyone to sleep?", a: ["Jigglypuff", "Snorlax", "Clefairy", "Meowth"] },
      { q: "What does Pikachu evolve into?", a: ["Raichu", "Pichu", "Jolteon", "Plusle"] },
      { q: "Which huge Pokémon is famous for sleeping in the middle of the road?", a: ["Snorlax", "Slowpoke", "Psyduck", "Onix"] }
    ],
    3: [
      { q: "Which type is super effective against Water-type Pokémon?", a: ["Grass", "Fire", "Rock", "Ground"] },
      { q: "Which Pokémon is number 1 in the National Pokédex?", a: ["Bulbasaur", "Pikachu", "Mew", "Arceus"] },
      { q: "Who is the boss of Team Rocket?", a: ["Giovanni", "Jessie", "Archie", "Cyrus"] },
      { q: "Which of these is NOT one of Eevee’s evolutions?", a: ["Raichu", "Vaporeon", "Jolteon", "Flareon"] }
    ],
    4: [
      { q: "Which Pokémon was created by scientists from Mew’s DNA?", a: ["Mewtwo", "Ditto", "Deoxys", "Porygon"] },
      { q: "Which type is super effective against Dragon-type Pokémon?", a: ["Fairy", "Fire", "Water", "Electric"] },
      { q: "In Pokémon Red and Blue, which town does your journey start in?", a: ["Pallet Town", "Viridian City", "Pewter City", "Cerulean City"] },
      { q: "In the original cartoon, who is Ash’s rival from his hometown?", a: ["Gary Oak", "Brock", "Tracey", "Ritchie"] }
    ],
    5: [
      { q: "Which item evolves Pikachu into Raichu?", a: ["Thunder Stone", "Fire Stone", "Moon Stone", "Leaf Stone"] },
      { q: "Which legendary bird is an Ice and Flying type?", a: ["Articuno", "Zapdos", "Moltres", "Lugia"] },
      { q: "Who is the Pokémon professor in Pokémon Red and Blue?", a: ["Professor Oak", "Professor Elm", "Professor Birch", "Professor Rowan"] },
      { q: "How many Pokémon were in the original Pokédex of Red and Blue?", a: ["151", "100", "150", "251"] }
    ],
    6: [
      { q: "Which type of move has no effect on Ghost-type Pokémon?", a: ["Normal", "Dark", "Psychic", "Fire"] },
      { q: "What number is Pikachu in the National Pokédex?", a: ["25", "1", "52", "151"] },
      { q: "What is the name of the region in the very first Pokémon games?", a: ["Kanto", "Johto", "Hoenn", "Sinnoh"] },
      { q: "According to the game’s creators, which Pokémon was the first one ever designed?", a: ["Rhydon", "Pikachu", "Bulbasaur", "Clefairy"] }
    ]
  },

  // Wizard Woods: The Lord of the Rings
  wizard: {
    1: [
      { q: "Which hobbit carries the One Ring to Mordor?", a: ["Frodo Baggins", "Bilbo Baggins", "Samwise Gamgee", "Pippin Took"] },
      { q: "What is the name of the gray wizard who guides the Fellowship?", a: ["Gandalf", "Saruman", "Radagast", "Elrond"] },
      { q: "Which creature calls the Ring “my precious”?", a: ["Gollum", "Smaug", "Shelob", "Treebeard"] },
      { q: "Which part of a hobbit is famously hairy?", a: ["Their feet", "Their ears", "Their hands", "Their noses"] }
    ],
    2: [
      { q: "Who is Frodo’s loyal gardener and best friend?", a: ["Samwise Gamgee", "Merry Brandybuck", "Pippin Took", "Bilbo Baggins"] },
      { q: "Which Dark Lord forged the One Ring?", a: ["Sauron", "Saruman", "Smaug", "The Witch-king"] },
      { q: "Where must the One Ring be destroyed?", a: ["Mount Doom", "Rivendell", "Minas Tirith", "The Shire"] },
      { q: "What is the name of the land where the hobbits live?", a: ["The Shire", "Gondor", "Rohan", "Mordor"] }
    ],
    3: [
      { q: "Which member of the Fellowship is an Elf?", a: ["Legolas", "Gimli", "Boromir", "Aragorn"] },
      { q: "Which member of the Fellowship is a Dwarf?", a: ["Gimli", "Legolas", "Faramir", "Boromir"] },
      { q: "Who wrote The Lord of the Rings?", a: ["J.R.R. Tolkien", "C.S. Lewis", "J.K. Rowling", "George R.R. Martin"] },
      { q: "How many members are in the Fellowship of the Ring?", a: ["Nine", "Seven", "Twelve", "Five"] }
    ],
    4: [
      { q: "What is the name of Aragorn’s reforged sword?", a: ["Andúril", "Sting", "Glamdring", "Orcrist"] },
      { q: "What is the name of the sword Bilbo gives to Frodo?", a: ["Sting", "Andúril", "Orcrist", "Glamdring"] },
      { q: "What are the giant tree herders like Treebeard called?", a: ["Ents", "Wargs", "Uruks", "Elves"] },
      { q: "What kind of creature is Shelob?", a: ["A giant spider", "A dragon", "A troll", "A giant bat"] }
    ],
    5: [
      { q: "Who is crowned King of Gondor in The Return of the King?", a: ["Aragorn", "Boromir", "Faramir", "Théoden"] },
      { q: "What is the name of the golden elven forest where Galadriel lives?", a: ["Lothlórien", "Rivendell", "Mirkwood", "Fangorn"] },
      { q: "What was Gollum’s name before the Ring changed him?", a: ["Sméagol", "Déagol", "Gríma", "Bolg"] },
      { q: "What is the name of Gandalf’s horse?", a: ["Shadowfax", "Brego", "Snowmane", "Bill"] }
    ],
    6: [
      { q: "The words on the One Ring are in which language?", a: ["The Black Speech of Mordor", "Sindarin", "Quenya", "Westron"] },
      { q: "Who defeats the Witch-king of Angmar in battle?", a: ["Éowyn, with Merry’s help", "Aragorn", "Gandalf", "Faramir"] },
      { q: "At which inn in Bree do the hobbits meet Strider?", a: ["The Prancing Pony", "The Green Dragon", "The Golden Perch", "The Ivy Bush"] },
      { q: "How many Rings of Power were given to the kings of Men?", a: ["Nine", "Seven", "Three", "Twenty"] }
    ]
  },

  // Glucose Gorge: diabetes
  sugar: {
    1: [
      { q: "Which organ makes insulin?", a: ["The pancreas", "The heart", "The lungs", "The stomach"] },
      { q: "What is a good quick fix for low blood sugar?", a: ["Juice or another fast sugar", "A glass of water", "A big salad", "A nap"] },
      { q: "Which hormone lets sugar move from your blood into your cells?", a: ["Insulin", "Adrenaline", "Melatonin", "Cortisol"] },
      { q: "What does a glucose meter measure?", a: ["Blood sugar", "Heart rate", "Body temperature", "Blood pressure"] }
    ],
    2: [
      { q: "What is the medical word for low blood sugar?", a: ["Hypoglycemia", "Hyperglycemia", "Hypothermia", "Hypertension"] },
      { q: "What is the medical word for high blood sugar?", a: ["Hyperglycemia", "Hypoglycemia", "Hyperactivity", "Hypothermia"] },
      { q: "What does CGM stand for?", a: ["Continuous glucose monitor", "Computerized glucose machine", "Central glucose meter", "Carb gram measurer"] },
      { q: "Which type of diabetes happens when the immune system attacks the cells that make insulin?", a: ["Type 1", "Type 2", "Gestational diabetes", "Prediabetes"] }
    ],
    3: [
      { q: "What are the cells in the pancreas that make insulin called?", a: ["Beta cells", "Alpha cells", "Red blood cells", "Nerve cells"] },
      { q: "Which of these can be a sign of low blood sugar?", a: ["Feeling shaky and sweaty", "Feeling extra full", "Itchy ears", "Sneezing"] },
      { q: "What small device can some people wear to deliver insulin all day long?", a: ["An insulin pump", "A pacemaker", "A nebulizer", "A hearing aid"] },
      { q: "What does the “rule of 15” for treating a low mean?", a: ["Eat 15 grams of fast carbs, then check again in 15 minutes", "Drink 15 glasses of water", "Wait 15 hours before eating", "Walk for 15 minutes"] }
    ],
    4: [
      { q: "What does an A1C test show?", a: ["Your average blood sugar over about 2 to 3 months", "Your blood sugar right this second", "Your cholesterol", "How much insulin is left in your pen"] },
      { q: "Which emergency medicine treats a severe low when someone can’t eat or drink?", a: ["Glucagon", "Insulin", "Ibuprofen", "An antibiotic"] },
      { q: "Which nutrient raises blood sugar the most?", a: ["Carbohydrates", "Protein", "Fat", "Water"] },
      { q: "Which hormone, also made in the pancreas, raises blood sugar?", a: ["Glucagon", "Insulin", "Serotonin", "Melatonin"] }
    ],
    5: [
      { q: "In which year was insulin first used to treat a person with diabetes?", a: ["1922", "1822", "1902", "1952"] },
      { q: "Which two Canadian scientists are famous for discovering insulin in 1921?", a: ["Frederick Banting and Charles Best", "Watson and Crick", "Marie and Pierre Curie", "Pasteur and Koch"] },
      { q: "What does DKA stand for?", a: ["Diabetic ketoacidosis", "Diabetic kidney attack", "Daily ketone average", "Dangerous kinase alert"] },
      { q: "What are the little clusters of cells in the pancreas that hold the beta cells called?", a: ["Islets of Langerhans", "Peyer’s patches", "Nodes of Ranvier", "Bundles of His"] }
    ],
    6: [
      { q: "World Diabetes Day, on November 14, falls on whose birthday?", a: ["Frederick Banting", "Charles Best", "Louis Pasteur", "Alexander Fleming"] },
      { q: "What is the usual target range for “time in range” on a CGM?", a: ["70 to 180 mg/dL", "20 to 50 mg/dL", "200 to 300 mg/dL", "0 to 70 mg/dL"] },
      { q: "Before lab-made human insulin, which animals’ pancreases was insulin made from?", a: ["Cows and pigs", "Sheep and goats", "Horses", "Chickens"] },
      { q: "In which year was the first human insulin made by bacteria approved for sale?", a: ["1982", "1922", "1965", "2001"] }
    ]
  }
};
