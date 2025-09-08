import CardBook from "./CardBook";

const CardList = ({ books, onAddToList }) => {
    return (
        <div className="card-list">
            {books.map((book) => 
                <CardBook 
                    book={book} 
                    key={book.key} 
                    onAddToList={onAddToList}
                />
            )}
        </div>
    );
};

export default CardList;