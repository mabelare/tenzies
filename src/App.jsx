import { useState, useEffect, use } from "react";
import Die from "./Die.jsx";
import { nanoid } from "nanoid";

function generateDie() {
  return {
    value: Math.ceil(Math.random() * 6),
    isHeld: false,
    id: nanoid(),
  };
}

function allNewDice() {
  return Array.from({ length: 10 }, generateDie);
}

export default function App() {
  const [dice, setDice] = useState(allNewDice());
  const [tenzies, setTenzies] = useState(false);

  useEffect(() => {
    const allHeld = dice.every((die) => die.isHeld);
    const firstValue = dice[0].value;
    const allSame = dice.every((die) => die.value === firstValue);
    if (allHeld && allSame) {
      setTenzies(true);
    }
  }, [dice]);

  function rollDice() {
    if (!tenzies) {
      setDice((oldDice) =>
        oldDice.map((die) => {
          return die.isHeld ? die : generateDie();
        })
      );
    } else {
      setTenzies(false);
      setDice(allNewDice());
    }
  }

  function holdDie(id) {
    setDice((oldDice) =>
      oldDice.map((die) =>
        die.id === id ? { ...die, isHeld: !die.isHeld } : die
      )
    );
  }
  const diceElements = dice.map((die) => (
    <Die
      key={die.id}
      value={die.value}
      isHeld={die.isHeld}
      hold={() => holdDie(die.id)}
    />
  ));

  return (
    <main className="min-h-screen flex items-center justify-center bg-blue-950">
      <div className="bg-white p-6 rounded-xl text-center w-80">
        <h1 className="text-2xl font-bold">Tenzies</h1>
        <p className="text-sm text-gray-500 mb-4">
          Roll until all dice are the same.
        </p>
        <div className="grid grid-cols-5 gap-3 mb-4">{diceElements}</div>
        <button
          onClick={rollDice}
          className="bg-blue-600 text-white px-6 py-2 rounded-md"
        >
          {tenzies ? "New Game" : "Roll"}
        </button>
  
      </div>
    </main>
  );
}
