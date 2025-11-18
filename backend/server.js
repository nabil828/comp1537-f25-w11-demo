const express = require("express")
const app = express()


const axios = require("axios")
const cors = require("cors")

const session = require("express-session");
const FileStore = require('session-file-store')(session);


var fileStoreOptions = {};

app.use(session({
  store: new FileStore(fileStoreOptions),
  secret: 'keyboard cat',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false }
}));


app.use(cors({
  origin: ['http://127.0.0.1:5500', 'http://localhost:5500'],
  credentials: true
}))

app.get('/api/pokemon', async (req, res) => {
  try {
    const result = await axios.get(`https://pokeapi.co/api/v2/pokemon/`)
    res.json(result.data)
  } catch (error) {
    res.status(500).send("Something went wrong with axios")
  }
})

// Hardcoded users (username/password)
const usersArray = [
  { username: "ash", password: "pikachu" },
  { username: "misty", password: "starmie" },
  { username: "brock", password: "onix" },
];


app.use(express.json())
app.post('/api/login', (req, res) => {
  const usernameFromCLient = req.body.username
  const passwordFromClient = req.body.password


  const userFound = usersArray
    .find(aUser =>
      aUser.username == usernameFromCLient
      && aUser.password == passwordFromClient)

  // console.log(userFound);

  if (!userFound) {
    res.status(401).json({ "msg": "Bad credentials" })
    return
  }

  req.session.user = {
    "username": usernameFromCLient,
    favoritesArr: []
  }

  res.json({
    "msg": "Credentials are Ok!"
  })
})


function isAuthenticated(req, res, next) {
  console.log(111);
  if (req.session.user) {
    next()
    return
  }
  else
    res.status(403).send("Forbidden")
}


app.use(isAuthenticated)

app.post("/api/favorite", (req, res) => {
  const pokemonName = req.body.pokemonName

  // add the pokemon  
  // console.log(req.session.id);
  // console.log(req.session);
  req.session.user.favoritesArr.push(pokemonName)


  res.json({
    "msg": `All good. ${pokemonName} got added.`
  })
})

app.get("/api/favorites", (req, res) => {
  res.json({
    "msg": req.session.user.favoritesArr

  })
})

app.listen(5000, (req, res) => {
  console.log("The server is up and running!");
})
