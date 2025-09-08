const CardBook = ({ book, onAddToList }) => {
    return (
        <div className="card-book">
            <h2>{book.title}</h2>
            <h3>{book.author_name ? book.author_name[0] : 'Autor desconocido'}</h3>
            <p>Año de publicación: {book.first_publish_year || 'No disponible'}</p>
            <button onClick={() => onAddToList(book)}>Agregar a lista</button>
        </div>
    );
};

export default CardBook;