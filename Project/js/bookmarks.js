import {getFavorites} from "./favorites.js";
import {displayItems} from "./UI.js";

const container = document.querySelector("#bookmarks-list");
container.tabIndex = -1;

function render(moveFocus = false){
    displayItems(
        getFavorites(),
        container, 
        "You have no bookmarks yet. Go back to the home page and add some!",
        () =>render(true),
        true
    );
    if(moveFocus) container.focus();
}
render();