import './App.css';
import { useState } from 'react';
import CardList from './components/CardList';
import ReadingList from './components/ReadingList';
import useBooks from './hooks/useBooks';

function App() {
  const [search, setSearch] = useState('');
  const [query, setQuery] = useState('');
  const { books, error, loading } = useBooks(query);
  const [readingList, setReadingList] = useState([]);

  const handleSearch = () => {
    setQuery(search);
  };

  const addToReadingList = (book) => {
    // Verificar si el libro ya está en la lista
    const isBookInList = readingList.some(item => item.id === book.id);
    if (!isBookInList) {
      const newBook = {
        ...book,
        readingStatus: 'pendiente',
        personalNotes: ''
      };
      setReadingList([...readingList, newBook]);
    } else {
      alert('Este libro ya está en tu lista de lectura');
    }
  };

  const updateBook = (id, field, value) => {
    setReadingList(readingList.map(book => 
      book.id === id ? { ...book, [field]: value } : book
    ));
  };

  const removeFromReadingList = (id) => {
    setReadingList(readingList.filter(book => book.id !== id));
  };

  return (
    <div className="app">
      <header>
        <h1>BookTrack</h1>
        <div className="search-container">
          <input
            type='text'
            placeholder='Buscar libro...'
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          />
          <button onClick={handleSearch}>Buscar</button>
        </div>
      </header>

      <main>
        <section className="results-section">
          <h2>Resultados de búsqueda</h2>
          {error && <p className="error-message">Error: {error.message}</p>}
          {loading && <p className="loading">Cargando...</p>}
          {!loading && !error && books.length === 0 && query !== '' && (
            <p className="no-results">No se encontraron resultados para "{query}"</p>
          )}
          {!loading && !error && books.length > 0 && (
            <CardList books={books} onAddToList={addToReadingList} />
          )}
        </section>

        <section className="reading-list-section">
          <h2>Tu lista de lectura</h2>
          {readingList.length === 0 ? (
            <p className="empty-list">Tu lista de lectura está vacía</p>
          ) : (
            <ReadingList 
              books={readingList} 
              onUpdateBook={updateBook}
              onRemoveBook={removeFromReadingList}
            />
          )}
        </section>
      </main>
    </div>
  );
}

export default App;