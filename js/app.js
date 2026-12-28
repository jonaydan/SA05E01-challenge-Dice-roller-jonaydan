// Dice roller — exercice : lance des dés et affiche leur face via un sprite.
// Le sprite fait 600px de large (6 faces de 100px) : on décale le background-position
// de -100px * (valeur - 1) pour afficher la bonne face.

/**
 * Génère un nombre aléatoire entre 1 et 6.
 * @returns {number}
 */
function randomDiceValue() {
  return Math.floor(Math.random() * 6) + 1;
}

/**
 * Crée un dé visuel et l'ajoute dans le conteneur cible.
 * @param {string} targetId - id de la div qui reçoit le dé ('player' ou 'dealer')
 * @param {number} value - valeur du dé (1 à 6)
 */
function createDice(targetId, value) {
  const dice = document.createElement('div');
  dice.classList.add('dice');
  // Positionne l'image de fond sur la face correspondant à la valeur
  dice.style.backgroundPosition = `${-100 * (value - 1)}px 0`;
  document.getElementById(targetId).appendChild(dice);
}

/**
 * Lance un dé dans la zone demandée.
 * @param {string} targetId
 */
function generateDice(targetId = 'player') {
  createDice(targetId, randomDiceValue());
}

/**
 * Demande à l'utilisateur combien de dés lancer, puis les génère.
 */
function rollDice() {
  const answer = prompt('Combien de dés voulez-vous lancer ?', '5');
  // prompt renvoie null si l'utilisateur annule
  if (answer === null) {
    return;
  }
  const count = parseInt(answer, 10);
  if (Number.isNaN(count) || count < 1) {
    return;
  }
  for (let i = 0; i < count; i += 1) {
    generateDice('player');
  }
}

// Bonus : ajout de la zone du dealer si elle n'existe pas déjà dans le HTML
if (!document.getElementById('dealer')) {
  const dealer = document.createElement('div');
  dealer.classList.add('board');
  dealer.id = 'dealer';
  document.getElementById('app').appendChild(dealer);
}

rollDice();
// Un tirage pour le dealer (bonus)
generateDice('dealer');
