import { useContext } from 'react';
import { BookContext } from '../../context/BookContext';
import BookCard from '../../ui/BookCard';

const ListedWishList = ({ sortingType }) => {
    const {wishList} = useContext(BookContext);
    const sortedBooks = sortingType
        ? [...wishList].sort((firstBook, secondBook) => secondBook[sortingType] - firstBook[sortingType])
        : wishList;

    if(wishList.length === 0){
        return <div className='h-[50vh] bg-gray-100 flex items-center justify-center'>
            <h2 className='text-3xl font-bold'>No wish list data found</h2>
        </div>
    }
    return (
        <div>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
                {sortedBooks.map((book)=>(
                    <BookCard key={book.bookId} books={book}/>
                ))}
            </div>
        </div>
    )
};

export default ListedWishList;