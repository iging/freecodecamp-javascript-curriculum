const searchInput = document.getElementById("search-input");
const searchButton = document.getElementById("search-button");
const creatureName = document.getElementById("creature-name");
const creatureId = document.getElementById("creature-id");
const creatureWeight = document.getElementById("weight");
const creatureHeight = document.getElementById("height");
const creatureTypes = document.getElementById("types");
const hp = document.getElementById("hp");
const attack = document.getElementById("attack");
const defense = document.getElementById("defense");
const specialAttack = document.getElementById("special-attack");
const specialDefense = document.getElementById("special-defense");
const speed = document.getElementById("speed");

const getCreature = async () => {
  try {
    const creatureNameOrId = searchInput.value.toLowerCase();
    const res = await fetch(
      `https://rpg-creature-api.freecodecamp.rocks/api/creature/${creatureNameOrId}`
    );
    const data = await res.json();
    creatureInfo(data);
  } catch (err) {
    alert("Creature not found");
    console.log(err);
  }
};

const creatureInfo = (data) => {
  const { name, id, height, weight, types, stats } = data;

  if (stats && stats.length >= 6) {
    hp.textContent = stats[0].base_stat;
    attack.textContent = stats[1].base_stat;
    defense.textContent = stats[2].base_stat;
    specialAttack.textContent = stats[3].base_stat;
    specialDefense.textContent = stats[4].base_stat;
    speed.textContent = stats[5].base_stat;
  } else {
    console.error("Stats is missing or incomplete");
  }

  creatureName.textContent = `${name[0].toUpperCase() + name.slice(1)}`;
  creatureId.textContent = `#${id}`;
  creatureWeight.textContent = `Weight: ${weight}`;
  creatureHeight.textContent = `Height: ${height}`;

  creatureTypes.innerHTML = "";

  if (types && types.length > 0) {
    types.forEach((type) => {
      const typeElement = document.createElement("span");
      if (typeof type === "string") {
        typeElement.textContent = type.toUpperCase();
      } else if (type.type && typeof type.type === "string") {
        typeElement.textContent = type.type.toUpperCase();
      } else if (type.type && type.type.name) {
        typeElement.textContent = type.type.name.toUpperCase();
      } else if (type.name) {
        typeElement.textContent = type.name.toUpperCase();
      }
      creatureTypes.appendChild(typeElement);
    });
  }
};

searchButton.addEventListener("click", (e) => {
  e.preventDefault();
  getCreature();
});

searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    searchButton.click();
  }
});
