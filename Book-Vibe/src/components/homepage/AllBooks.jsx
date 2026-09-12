import React,{use} from 'react';
import BookCard from '../../ui/BookCard';



const bookPromise = fetch('/booksData.json').then(res=> res.json())

const AllBooks = () => {
    const books = use(bookPromise);
    return <div className='my-12 container mx-auto'>
        <h2 className='font-bold text-3xl text-center mb-5'>Books</h2>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10'>
            {
            books.map((books,ind) => {
                return <BookCard key={ind} books={books}/>
            })
                                } 
        </div>  
                        </div>
};

export default AllBooks;