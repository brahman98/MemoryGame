import { useEffect, useState, useRef } from 'react'

const emojis = ['🍕', '🚀', '🎸', '🌞', '🔥', '🖤']

function createDeck() {
  const deck = [...emojis, ...emojis].map((emoji, index) => ({
    id: index,
    emoji: emoji,
  }));
  return deck.sort(() => Math.random() - 0.5)
}

function App() {
  const [cards, setCards] = useState(createDeck);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);
  const timeRef = useRef(null);

  function handleCardClick(card) {
    if (
      locked || flipped.includes(card.id) || matched.includes(card.id)
    ) { return }

    const nextFlipped = [...flipped, card.id];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((prev) => prev + 1);
      setLocked(true);
      const first = cards.find(
        (item) => item.id === nextFlipped[0]
      );
      const second = cards.find(
        (item) => item.id === nextFlipped[1]
      );

      if (first.emoji === second.emoji) {
        setMatched((prev) => [...prev, first.id, second.id]);
        setFlipped([]);
        setLocked(false);
      } else {
        timeRef.current = setTimeout(() => {
          setFlipped([]);
          setLocked(false);
        }, 1000);
      }
    }
  }

  useEffect(() => {
    return () => clearTimeout(timeRef.current);
  }, []);

  function restartGame() {
    clearTimeout(timeRef.current);
    setCards(createDeck());
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setLocked(false);
  }
  const isWon = matched.length === cards.length;


  return (
    <div className="app">
      <header className='header'>
        <h1 className='logo'>MEMORY GAME</h1>
        <p>тренажер памяти</p>
      </header>

      <main className='game'>
        <h2>Найди все пары</h2>
        <p>Открывай карточки и запоминай, где спрятаны одинаковые эмодзи</p>

        <div className="stats">
          <div className="stat">
            <span>ХОДЫ</span>
            <strong>{moves}</strong>
          </div>

          <div className="stat">
            <span>НАЙДЕНО ПАР</span>
            <strong>{matched.length / 2} / 6</strong>
          </div>

          <div className="board">
            {cards.map((card) => {
              const isFlipped = flipped.includes(card.id);
              const isMatched = matched.includes(card.id);
              return (
                <button
                  key={card.id} className={`card ${isFlipped || isMatched ? "open" : ""
                    } ${isMatched ? "matched" : ""}`}
                  onClick={() => handleCardClick(card)}
                  disabled={isFlipped || isMatched || locked}
                >
                  <span>
                    {isFlipped || isMatched ? card.emoji : "?"}
                  </span>
                </button>
              );
            })}
          </div>
          {isWon && (
            <div className="win-message">
              Поздравляем! Все пары найдены!
              Вам потребовалось {moves} ходов!
            </div>
          )}
          <button className='restart' onClick={restartGame}>Новая игра</button>
        </div>
      </main>

      <footer>
        сделано на реакте ®
      </footer>
    </div>
  )
}

export default App
