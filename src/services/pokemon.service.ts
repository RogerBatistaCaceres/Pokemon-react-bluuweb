import { getRandomIntInclusive } from "../lib/random-number";
import type { Pokemon } from "../types/pokemon.interface";

const POKEMON_API_URL = "https://pokeapi.co/api/v2/pokemon";
const MAX_POKEMON_COUNT = 151;

const fakePromise = <T>(data:T, delay: number=1000): Promise<T> => {
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve(data);
        }, delay);
    });
};

export const getRandomPokemon = async ():  Promise<Pokemon> => {
    const randomId = getRandomIntInclusive(1,MAX_POKEMON_COUNT);
    const response = await fetch(`${POKEMON_API_URL}/${randomId}`);
   
   // Esto no es necesario, es una demora de un segundo para que se vea el isLoading
   // esto simula que estamos consumiendo el API
    await fakePromise(null,1000);

    if (!response.ok) {
        throw new Error(`Error fetching Pokémon with ID $ {randomId}`);
    }

    const data = await response.json();

    return {
        id: data.id,
        name: data.name,
        image: data.sprites.other["official-artwork"].front_default,
    };
};

const normalizePokemonName = (name: string): string =>{
    return name
    .toLocaleLowerCase()  // pasarlo a minúsculas
    .trim()  //Elimina espacios en blanco a la izquierda y a la derecha..
    .normalize("NFD")  // Normaliza a caracteres acentuados
    .replace(/[\u0300-\u036f]/g,"") //Elimina los acentos
    .replace(/[^a-z0-9]/g,"") //Elimina caracteres especiales
}

const isPokemonNameValid = (pokemonName: string, userInput: string): boolean => {
 const normalizedPokemonName = normalizePokemonName(pokemonName);
 const normalizedUserInput = normalizePokemonName(userInput);
 return normalizedPokemonName === normalizedUserInput;
}

export const pokemonService = {
    getRandomPokemon,
    isPokemonNameValid,
}