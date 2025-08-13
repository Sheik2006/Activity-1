const createCardBtn = document.getElementById("createCardBtn");
const container = document.getElementById("container");

createCardBtn.addEventListener("click", () => {
  const card = document.createElement("div");
  card.className = "card";

  // Card text
  const cardText = document.createElement("p");
  cardText.textContent = "I am a Card";

  // Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.className = "delete-btn";

  deleteBtn.addEventListener("click", () => {
    container.removeChild(card);
  });

  // Append elements
  card.appendChild(cardText);
  card.appendChild(deleteBtn);
  container.appendChild(card);
});
