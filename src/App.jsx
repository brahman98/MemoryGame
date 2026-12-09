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
  // массив всех карточек
  const [cards, setCards] = useState(createDeck);
  // ID открытых карточек
  const [flipped, setFlipped] = useState([]);
  // ID найденных карточек
  const [matched, setMatched] = useState([]);
  // Количество ходов
  const [moves, setMoves] = useState(0);
  // Блокировка кликов во время проверки пары
  const [locked, setLocked] = useState(false);
  // таймер ссылка
  const timeRef = useRef(null);

  // обработчик события клик на карточку
  function handleCardClick(card) {
    // запрет на открытие карточки повторно
    if (
      locked || flipped.includes(card.id) || matched.includes(card.id)
    ) { return }

    const nextFlipped = [...flipped, card.id];
    setFlipped(nextFlipped);

    // если открыты две карточки
    if (nextFlipped.length === 2) {
      setMoves((prev) => prev + 1);
      setLocked(true);
      const first = cards.find(
        (item) => item.id === nextFlipped[0]
      );
      const second = cards.find(
        (item) => item.id === nextFlipped[1]
      );

      // проверка совпадения 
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

  // удаляем таймер
  useEffect(() => {
    return () => clearTimeout(timeRef.current);
  }, []);

  // перезапуск игры, нова доска, чистка переменных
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
