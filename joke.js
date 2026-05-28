// element inner HTML is used to populate a div with HTML 
// sarch online about thsis methood and create a website 
//with a div tag containing a random joke given an rray 
//of jokes use math.random and fetch jokes from the internet 
//(use any website to create the array )
//your website should show a random joke on every relode 
// mininmunm length of your jokes araray should be 10 !!


//array of a 50 jokes 
let jokes = [

"Why don’t they play poker in the jungle? Too many cheetahs" ,

" What did the frustrated cat say? Are you kitten me right meow",

" What kind of tea is hard to swallow? Reality",

" What did the Buddhist say to the hot dog vendor? Make me one with everything",

" How did the hamburger know he needed new pants? His buns were showing",

" What do you call two monkeys that share an Amazon account? Prime mates",

" What do you call a pile of cats? A meow-tain",

" If you’re American when you go into a bathroom and when you come out, what are you while you’re inside? European",

" What’s the leading cause of dry skin? Towels",

" When does Snoop Dogg use an umbrella? For drizzle",

" What kind of cereal do dads like? Corn flakes",

" When does a joke become a dad joke? When it becomes apparent",

" Why is it hard to explain puns to kleptomaniacs? They always take things literally",

" If you see a robbery at an Apple store, what does it make you? An Iwitness",

"Why did the M&M go to school? Because he wanted to be a Smartie",

"Why was the candle happy? It was liiit",

"Why wouldn’t the sesame seed leave the casino? It was on a roll",

" Why shouldn’t you write with a broken pencil? Because it’s pointless",

"Why is Peter Pan always flying? He neverlands",

"What kind of pants does Mario wear? Denim denim denim",

"What did the buffalo say when his son left? Bison",

"Why did the chef die? He ran out of thyme",

"Where can you find your grandma in a hurry? Insta-gram",

"What do dentists call their x-rays? Tooth pics",

"why did the farmer win an award He was out standing in his field",

"Why do melons have weddings? Because they cantaloupe",

"My teachers told me my procrastination would keep me from being successful. I told them, “Just you wait",

"Why can’t a bike stand on its own? It’s two-tired",

"What did the duck say when it bought lip gloss? “Put it on my bill”",

"Why did the bee get married? He found his honey",

"Why can’t you trust atoms? Because they make up everything",

"Why do mushrooms get invited to every party? Because they’re fun-gis",

"Do you call an elephant that doesn’t matter? An ir-relephant",

"Where did Napoleon keep his armies? In his sleevies",

"What do you call a can opener that doesn’t work? A can’t opener",

"I can’t tell if I like my blender or not… It keeps giving me mixed results",

"How does a penguin build its house? Igloos it together",

"What do you call a fake noodle? An impasta",

"Why was 6 afraid of 7? Because 7 ate 9",

"What do you call a cold dog? A chili dog",

"What did the bartender say to the horse? Why the long face",

"Who keeps the ocean clean? Mer-maids",

"What do you call a dinosaur with an extensive vocabulary? A thesaurus",

"Knock knock – Who’s there – Annie – Annie who? – Annie body gonna open this door?",

"Knock knock – Who’s there – Nana – Nana who? – Nana your business",

"Knock knock – Who’s there – Spell – Spell who? – W-H-O",

"Knock knock – Who’s there – Justin – Justin who? – Justin the neighborhood, thought I’d stop by",

"Knock knock – Who’s there – Cows go – Cows go who – No cows go moo",

"Knock knock – Who’s there – Boo – Boo who? – Why are you crying?",

"Knock knock – Who’s there – Beets – Beets who? – Beets me",
]

// // give the random jokes to the user 
//  let randomjokes = Math.floor(Math.random()*jokes.length);

// //making a condition for when the user refresh the page the new joke load 
// // first to load the randomjokes
// console.log(randomjokes);

//
// document.getElementsByClassName("joke-display")=console.log(randomjokes);


// // give the random jokes to the user 
// let randomjokes = Math.floor(Math.random() * jokes.length);

// // array se actual joke nikalna
// let finalJoke = jokes[randomjokes];

// // show the joke
// console.log(finalJoke);

/*// give the random jokes to the user 
let randomjokes = Math.floor(Math.random() * jokes.length);

// array se actual joke nikalna
let finalJoke = jokes[randomjokes];

// ✅ Box me show karo
document.getElementById("joke-display").innerText = finalJoke;*/

// Joke dikhane ka function
function showRandomJoke() {
    let randomjokes = Math.floor(Math.random() * jokes.length);
    let finalJoke = jokes[randomjokes];
    document.getElementById("joke-display").innerText = finalJoke;
}

// Page load hone par joke dikhao
showRandomJoke();

// Reload click karne par naya joke aaye
document.querySelector(".reload-text").addEventListener("click", function() {
    showRandomJoke();
});




