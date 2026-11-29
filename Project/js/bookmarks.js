import {getFavorites} from "./favorites.js";
import {renderList} from "./UI.js";

const container = document.querySelector("#bookmarks-list");

function reder(){
    displayItems(
        getFavorites(),
        container, 
        "You have no bookmarks yet. Go back to the home page and add some!",
        render
    );
}
render();