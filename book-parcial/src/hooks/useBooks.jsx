import { useState, useEffect } from "react";

const useBooks = (search) => {
    const [books, setBooks] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!search) {
            setBooks([]);
            return;
        }

        const getBooks = async () => {
            setLoading(true);
            setError(null);
            try {
                const response = await fetch(`https://openlibrary.org/search.json?q=${search}&limit=10`);
                if (!response.ok) {
                    throw new Error('Error al cargar los libros');
                }
                const data = await response.json();
                
                // Añadir un id único a cada libro
                const booksWithId = data.docs.map(book => ({
                    ...book,
                    id: book.key // Usamos la key de OpenLibrary como id
                }));
                
                setBooks(booksWithId);
            } catch (error) {
                setError(error);
            } finally {
                setLoading(false);
            }
        };

        getBooks();
    }, [search]);

    return { books, error, loading };
};

export default useBooks;