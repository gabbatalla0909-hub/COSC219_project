const STORAGE_KEY = "favorites";

export function getFavorites(){
    try{
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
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
    return getFavorites().some((fav) => fav ===id);
}

export function toggleFavorites(item){
    let fav = getFavorites();
    const exists = fav.some((fav) => fav === item);
    fav = exists ? fav.filter((fav) => fav !== item) : [...fav, item];
    saveFavorites(fav);
    return !exists;
}