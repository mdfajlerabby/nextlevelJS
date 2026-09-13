import React, { useContext } from 'react';
import { BookContext } from '../../context/BookContext';
import BookCard from '../../ui/BookCard';

const ListedReadList = () => {
    const {storedBook,wishList} = useContext(BookContext);
    console.log(storedBook,wishList,"bookContext");
    return (
        <div>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
                {storedBook.map((book,ind)=>(
                    <BookCard key={ind} books={book}/>
                ))}
            </div>
        </div>
    )
};

export default ListedReadList;