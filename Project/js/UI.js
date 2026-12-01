//This turns reccomendations into cards and displays them in the container. It also handles the favorite button functionality.

import {isFavorite, toggleFavorites, removeFavorites} from './favorites.js';

function setFavButton(button, isFav){
    button.textContent = isFav ? "★ Favorited" : "☆ Favorite";
    button.setAttribute("aria-pressed", String (isFav));
}

function createCard(item, onChange, removeMode){
    const card = document.createElement("article")


const img = document.createElement("img");
img.src = item.image;
img.alt = item.name;
card.appendChild(img);

const title = document.createElement("h3");
title.textContent = item.name;

const desc= document.createElement("p");
desc.textContent = item.description;

const button = document.createElement("button");
button.type = "button";

if(removeMode){
    button.textContent = "Remove";
    button.setAttribute("aria-label", "Remove " + item.name);
    button.addEventListener("click", () => {
        removeFavorites(item.id);
        if(onChange) onChange();
    });
}else{
    setFavButton(button, isFavorite(item.id));
    button.setAttribute("aria-label", "Favorite " + item.name);
    button.addEventListener("click", () => {
    const newFav = toggleFavorites(item);
    setFavButton(button, newFav);
        if(onChange) onChange();
    });
}
card.append(img, title, desc, button);
// If image doesn't display, remove the card
img.onerror = () => {
    card.remove();
}
return card;
}

export function displayItems(items, container, emptyMessage, onChange, removeMode = false){
    container.replaceChildren();
    if(items.length === 0){
        const msg = document.createElement("p");
        msg.textContent = emptyMessage;
        container.append(msg);
        return;
    }
    items.forEach((item) => container.append(createCard(item, onChange, removeMode)));
}