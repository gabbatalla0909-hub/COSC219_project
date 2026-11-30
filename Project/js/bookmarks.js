import {getFavorites} from "./favorites.js";
import {displayItems} from "./UI.js";

const container = document.querySelector("#bookmarks-list");

function render(){
    displayItems(
        getFavorites(),
        container, 
        "You have no bookmarks yet. Go back to the home page and add some!",
        render
    );
}
render();