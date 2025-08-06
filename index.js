import bodyParser from "body-parser";
import express from "express";
import path from "path";
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port =3000;
const API_KEY = 'super-secret-key';


function randomjoke() {
  return jokes[Math.floor(Math.random() * jokes.length)];
}


app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.urlencoded({extended: true}))
         
// get a random joke
app.get('/random',(req,res)=>{
    const j = randomjoke()
    res.json(j)
});

//get specific joke
app.get('/jokes/:id',(req,res)=>{
    const id = parseInt(req.params.id);
    const j = jokes.find((joke) => joke.id === id);
    res.json(j)

})

//get a joke by filtering on the joke type
app.get('/jokes',(req,res)=>{
    const cat = req.query.cat;
    const j = jokes.filter((joke) => joke.category == cat);
    res.json(j)

})

//post a new joke
app.post('/jokes',(req,res)=>{
    const j = {
        id: jokes.length + 1,
        joke: req.body.joke,
        category: req.body.cat
    }
    jokes.push(j);
    res.json(j)
})

//put to update a joke intyerly
app.put('/jokes/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const s = jokes.findIndex((joke) => joke.id === id);

  if (s === -1) {
    return res.status(404).json({ error: "Joke not found" });
  }

  const j = {
    id: id,
    joke: req.body.joke,
    category: req.body.cat
  };

  jokes[s] = j;
  res.json(j);
});

//patch updaet a little bit of joke
app.patch('/jokes/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const joke = jokes.find((j) => j.id === id);

  if (!joke) {
    return res.status(404).json({ error: 'Joke not found' });
  }

  if (req.body.joke !== undefined) {
    joke.joke = req.body.joke;
  }

  if (req.body.cat !== undefined) {
    joke.category = req.body.cat;
  }

  res.json(joke);
});
//delete a joke
app.delete('/jokes/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = jokes.findIndex(joke => joke.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Joke not found' });
  }

  const deletedJoke = jokes.splice(index, 1); // remove 1 item at index
  return res.status(200).json({ message: 'Joke deleted' });
});

//delete all with api key
app.delete('/all', (req, res) => {
  const clientKey = req.query.key;

  if (clientKey !== API_KEY) {
    return res.status(403).json({ error: 'Invalid or missing API key' });
  } else {
    jokes.length = 0;  
    res.sendStatus(200);
  }
});




app.listen(port, ()=>{
    console.log(`serve run in https://localhost::${port}`);
})

const jokes = [
  { id: 1, joke: "Why don’t scientists trust atoms? Because they make up everything!", category: "general" },
  { id: 2, joke: "Why did the math book look sad? Because it had too many problems.", category: "tech" },
  { id: 3, joke: "Why do cows wear bells? Because their horns don’t work.", category: "dad" },
  { id: 4, joke: "Why don’t skeletons fight each other? They don’t have the guts.", category: "animal" },
  { id: 5, joke: "Why was the computer cold? It forgot to close its Windows.", category: "school" },
  { id: 6, joke: "I told my computer I needed a break, and it said 'No problem, I’ll go to sleep.'", category: "science" },
  { id: 7, joke: "Why can’t your nose be 12 inches long? Because then it would be a foot.", category: "general" },
  { id: 8, joke: "How does a penguin build its house? Igloos it together.", category: "tech" },
  { id: 9, joke: "What do you get when you cross a snowman and a vampire? Frostbite.", category: "dad" },
  { id: 10, joke: "What do you call fake spaghetti? An impasta.", category: "animal" },
  { id: 11, joke: "Why was the math teacher suspicious of prime numbers? They were acting odd.", category: "school" },
  { id: 12, joke: "Why don’t some couples go to the gym? Because some relationships don’t work out.", category: "science" },
  { id: 13, joke: "How do you organize a space party? You planet.", category: "general" },
  { id: 14, joke: "Why did the scarecrow win an award? Because he was outstanding in his field.", category: "tech" },
  { id: 15, joke: "Why was the broom late? It swept in.", category: "dad" },
  { id: 16, joke: "Parallel lines have so much in common. It’s a shame they’ll never meet.", category: "animal" },
  { id: 17, joke: "Why did the cat sit on the computer? To keep an eye on the mouse.", category: "school" },
  { id: 18, joke: "I would tell you a construction joke, but I’m still working on it.", category: "science" },
  { id: 19, joke: "What do you call a dinosaur with an extensive vocabulary? A thesaurus.", category: "general" },
  { id: 20, joke: "What did one wall say to the other? I’ll meet you at the corner.", category: "tech" },
  { id: 21, joke: "Why don’t scientists trust atoms? Because they make up everything!", category: "dad" },
  { id: 22, joke: "Why did the math book look sad? Because it had too many problems.", category: "animal" },
  { id: 23, joke: "Why do cows wear bells? Because their horns don’t work.", category: "school" },
  { id: 24, joke: "Why don’t skeletons fight each other? They don’t have the guts.", category: "science" },
  { id: 25, joke: "Why was the computer cold? It forgot to close its Windows.", category: "general" },
  { id: 26, joke: "I told my computer I needed a break, and it said 'No problem, I’ll go to sleep.'", category: "tech" },
  { id: 27, joke: "Why can’t your nose be 12 inches long? Because then it would be a foot.", category: "dad" },
  { id: 28, joke: "How does a penguin build its house? Igloos it together.", category: "animal" },
  { id: 29, joke: "What do you get when you cross a snowman and a vampire? Frostbite.", category: "school" },
  { id: 30, joke: "What do you call fake spaghetti? An impasta.", category: "science" },
  { id: 31, joke: "Why was the math teacher suspicious of prime numbers? They were acting odd.", category: "general" },
  { id: 32, joke: "Why don’t some couples go to the gym? Because some relationships don’t work out.", category: "tech" },
  { id: 33, joke: "How do you organize a space party? You planet.", category: "dad" },
  { id: 34, joke: "Why did the scarecrow win an award? Because he was outstanding in his field.", category: "animal" },
  { id: 35, joke: "Why was the broom late? It swept in.", category: "school" },
  { id: 36, joke: "Parallel lines have so much in common. It’s a shame they’ll never meet.", category: "science" },
  { id: 37, joke: "Why did the cat sit on the computer? To keep an eye on the mouse.", category: "general" },
  { id: 38, joke: "I would tell you a construction joke, but I’m still working on it.", category: "tech" },
  { id: 39, joke: "What do you call a dinosaur with an extensive vocabulary? A thesaurus.", category: "dad" },
  { id: 40, joke: "What did one wall say to the other? I’ll meet you at the corner.", category: "animal" },
  { id: 41, joke: "Why don’t scientists trust atoms? Because they make up everything!", category: "school" },
  { id: 42, joke: "Why did the math book look sad? Because it had too many problems.", category: "science" },
  { id: 43, joke: "Why do cows wear bells? Because their horns don’t work.", category: "general" },
  { id: 44, joke: "Why don’t skeletons fight each other? They don’t have the guts.", category: "tech" },
  { id: 45, joke: "Why was the computer cold? It forgot to close its Windows.", category: "dad" },
  { id: 46, joke: "I told my computer I needed a break, and it said 'No problem, I’ll go to sleep.'", category: "animal" },
  { id: 47, joke: "Why can’t your nose be 12 inches long? Because then it would be a foot.", category: "school" },
  { id: 48, joke: "How does a penguin build its house? Igloos it together.", category: "science" },
  { id: 49, joke: "What do you get when you cross a snowman and a vampire? Frostbite.", category: "general" },
  { id: 50, joke: "What do you call fake spaghetti? An impasta.", category: "tech" },

];
