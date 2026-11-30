const STORAGE_KEY = "favorites";

export function getFavorites(){
    try{
        return (JSON.parse(localStorage.getItem(STORAGE_KEY)) || []).filter(Boolean);
    }catch(e){
        console.error("Error reading favorites from localStorage", e);
        return [];
    }
}

function saveFavorites(list){
    try{
        localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    }catch(e){
        console.error("Something went wrong, save did not occur")
    }
}

export function isFavorite(id){
    return getFavorites().some((fav) => fav.id ===id);
}

export function toggleFavorites(item){
    const exists = isFavorite(item.id);
    if(exists){
        removeFavorites(item.id);
    }else{
        saveFavorites([...getFavorites(), item]);
    }
    return !exists;
}

export function removeFavorites(id){
    const favs = getFavorites().filter((fav) => fav.id !== id);
    saveFavorites(favs);
}