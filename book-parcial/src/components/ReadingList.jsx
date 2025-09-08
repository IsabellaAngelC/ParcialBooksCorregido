const ReadingList = ({ books, onUpdateBook, onRemoveBook }) => {
    return (
        <div className="reading-list">
            {books.map((book) => (
                <div className="reading-book" key={book.id}>
                    <h3>{book.title}</h3>
                    <p>Autor: {book.author_name ? book.author_name[0] : 'Desconocido'}</p>
                    <p>Año: {book.first_publish_year || 'N/A'}</p>
                    
                    <div className="book-controls">
                        <label>
                            Estado:
                            <select 
                                value={book.readingStatus} 
                                onChange={(e) => onUpdateBook(book.id, 'readingStatus', e.target.value)}
                            >
                                <option value="pendiente">Pendiente</option>
                                <option value="leyendo">Leyendo</option>
                                <option value="terminado">Terminado</option>
                            </select>
                        </label>
                        
                        <label>
                            Notas:
                            <textarea 
                                value={book.personalNotes} 
                                onChange={(e) => onUpdateBook(book.id, 'personalNotes', e.target.value)}
                                placeholder="Añade tus notas aquí..."
                            />
                        </label>
                        
                        <button 
                            className="remove-btn"
                            onClick={() => onRemoveBook(book.id)}
                        >
                            Eliminar
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ReadingList;