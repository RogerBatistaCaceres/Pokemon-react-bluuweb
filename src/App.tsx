import { useWindowSize } from "react-use";
import PokemonDisplay from "./components/pokemon-display";
import PokemonForm from "./components/pokemon-form";
import PokemonResult from "./components/pokemon-result";
import { GameState, useGameManager } from "./hooks/use-game-manager";
import ReactConfetti from "react-confetti";

const App = () => { 

  const {loadNewPokemon, pokemon, error, isLoading, gameState, handlePokemonNameSubmit} = useGameManager()

  const {width, height} = useWindowSize(); // para tamaño de la pantalla

  if (error) {
    return <div className ="alert alert-danger text-center"> {error}</div>
  }

  // margin x auto, y margin arriba/abajo 5
  // puntos de quiebre en pantallas desde 0 hasta el infinito va a 
  // ocupar 12 espacios en sistemas de columnas,
  // en pantallas md va a ocupar 8 y en pantallas lg va a ocupar 6
  return <div className="container mx-auto my-5">
{ 
  gameState === GameState.Correct && (
    <ReactConfetti
    width = {width}
    height = {height}
    numberOfPieces={300}
    recycle={false}
    />
  )
}

    <div className= "row justify-content-center">
      <div className="col-12 col-md-8 col-lg-6">
      <PokemonDisplay 
      pokemon={pokemon}
      isLoading={isLoading}
      gameState={gameState}
      />
      <PokemonForm 
      gameState= {gameState}
      handlePokemonNameSubmit={handlePokemonNameSubmit}
      />
      <PokemonResult 
      gameState= {gameState}
      loadNewPokemon={loadNewPokemon}
      />
      </div>
    </div>
  </div>;
  };

export default App;
