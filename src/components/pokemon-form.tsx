import { useState } from "react";
import { GameState } from "../hooks/use-game-manager";
interface Props{
  handlePokemonNameSubmit: (userInput: string) => void;
  gameState: GameState
}

const PokemonForm = ({handlePokemonNameSubmit, gameState}:Props) => {
  // Transforma lo que tomo del ejemplo de la página de boostrap a jsx.
  // porque tiene clases y atributos html y hay que convertirlo a jsx
  // https://getbootstrap.com/docs/5.3/forms/input-group/#button-addons
  // https://transform.tools/html-to-jsx
  
  // Vamos a hacer un formulario controlado

  const [inputValue, setInputValue] = useState("");

  const handleSubmit = (e:React.FormEvent) =>{
    // esta próxima linea me elimina lo que hace por defecto el navegador
    e.preventDefault();
    if (!inputValue.trim()){
      // console.log("Input is empty");
      return;
    }
    // console.log(`Searching for Pokémon: ${inputValue}`);
    handlePokemonNameSubmit(inputValue.trim().toLocaleLowerCase());
    setInputValue(""); // clear input after submission
  }

  return (
    <form className="input-group my-4" onSubmit= {handleSubmit}>
  <input
    type="text"
    className="form-control"
    placeholder="¿Quién es ese Pokémon?"
    aria-label="¿Quién es ese Pokémon?"
    value ={inputValue}
    // Onchange es el que hace la magia de pasar el valor en tiempo real
    onChange={(e)=> setInputValue(e.target.value)}
    autoFocus
    disabled ={gameState !==  GameState.Playing}
   
  />
  <button
    className="btn btn-outline-dark"
    type="submit"
    // Si el input no tiene datos que se deshabilite el botón.
    disabled ={!inputValue.trim() || gameState !== GameState.Playing }

  >
    Jugar
  </button>
</form>
  )
}

export default PokemonForm