const TITRE_PLAT = document.getElementById("titre-plat");
const INPUT_PLAT = document.getElementById("nom-plat");
const BTN = document.getElementById("btn-plat");

const RECETTE = document.getElementById("recette");
const ERROR = document.getElementById("error");

BTN.addEventListener("click", () =>{
    const nomRecette = INPUT_PLAT.value.trim();

    ERROR.textContent = "";

    if (nomRecette !== "") {
        rechercheRecette(nomRecette);
    }
    else{
        ERROR.textContent = "Veuillez écrire le nom d'un plat" 
    }
})


async function rechercheRecette(nomRec) {

    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${nomRec}`);
    const data = await res.json();

    const meal = data.meals[0];

    const ingredients = [];

    for(let i = 1; i <= 20; i++) {
    const ingredient = meal["strIngredient" + i];

        if(ingredient && ingredient.trim() !== "") {
            ingredients.push(ingredient);
        }
    }
    //meal["strIngredient"+i]
}
