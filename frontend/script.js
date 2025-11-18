

async function loginFunction() {
  const resultTEXT = await fetch(
    `http://127.0.0.1:5000/api/login`,
    {
      "method": "POST",
      "headers": { "Content-Type": "application/json" },
      "body": JSON.stringify(
        {
          "username": usernameInput.value,
          "password": passwordInput.value
        }
      ),
      "credentials": "include"
    }
  )
  const resultJSON = await resultTEXT.json()

  if (resultJSON.msg == "Credentials are Ok!") {
    fetchPokemon()
    ErrMSGDiv.innerHTML = ` `
  }
  else {
    ErrMSGDiv.innerHTML = `
    ${resultJSON.msg}
    `
    pokemonList.style.display = "none"
  }
}

async function fetchPokemon() {
  try {
    const resultTEXT = await fetch("http://127.0.0.1:5000/api/pokemon", {
      "credentials": "include"
    })
    const resultJSON = await resultTEXT.json()
    for (aPokemon of resultJSON.results) {
      const liItem = document.createElement(`li`)
      liItem.innerHTML = `
        ${aPokemon.name}
          <button onclick="addToFavorites('${aPokemon.name}')">Add to Favorite</button>
        `
      pokemonList.appendChild(liItem)
    }
  } catch (error) {
    console.log(error);
  }
}


addToFavorites = async (aPokemonName) => {
  // 1. fetch POST to backend
  const resultText = await fetch(`http://127.0.0.1:5000/api/favorite`, {
    "method": "POST",
    "headers": { "Content-Type": "application/json" },
    "body": JSON.stringify(
      {
        "pokemonName": aPokemonName
      }
    ),
    "credentials": "include"
  })

  const resultJSON = await resultText.json()
  console.log(resultJSON.msg);

  // 2. update the displayed Favorites
  const resultText2 = await fetch(`http://127.0.0.1:5000/api/favorites`, {
    "credentials": "include"
  })
  const resultJSON2 = await resultText2.json()
  console.log(resultJSON2.msg);

  favoritesList.innerHTML = ``
  for (aFav of resultJSON2.msg) {
    const liItem = document.createElement(`li`)
    liItem.innerHTML = `
        ${aFav}
        
        `
    favoritesList.appendChild(liItem)

  }
}

