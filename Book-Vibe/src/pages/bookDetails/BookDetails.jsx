import React, { useContext, useState } from 'react';
import { use } from 'react';
import { useLoaderData, useParams } from 'react-router';
import { BookContext } from './../../context/BookContext';


// const bookPromise = fetch('/booksData.json').then((res) => res.json());

const BookDetails = () => {
    const {bookId:bookParamsId} = useParams();


    // const books = use(bookPromise)
    const books = useLoaderData();

    const expectedBook = books.find((book) => book.bookId == bookParamsId)
    // console.log(expectedBook,"expectedBook");

    const {bookId,bookName,author,image,review,totalPages,rating,category,tags,publisher,yearOfPublishing} = expectedBook;

    // Mark As Read Button Function





    const {handelMarkAsRead,handelWishList} = useContext(BookContext);
    // console.log(handelMarkAsRead,storedBook,"bookContext");
    

    return (
        <div className="grid grid-cols-2 bg-base-100 shadow-sm  container mx-auto my-5">
            <figure className='w-full flex items-center justify-center bg-gray-50 rounded-xl'>
                <img
                src={image}
                className='h-[400px]'
                alt="Album" />
            </figure>
            <div className="card-body space-y-3">
                <h2 className="card-title text-3xl">{bookName}</h2>
                <p className=" text-2ml font-bold">By : {author}</p>
                <p className='py-2 border-y '>{category}</p>
                <p><span className='font-bold'>Review :</span> {review}</p>
                <div className='flex items-center gap-2'><span className='font-bold'>Tag </span>
                                {tags.map((tag, ind) => (
                                <div key={ind} className="badge badge-soft badge-success font-bold">{tag}</div>
                            ))}
                </div>
                <div className="border-t space-y-3">
                    <div className='flex justify-between items-center gap-2'>
                        <span>Number Of Pages : </span><span className='font-bold'>{totalPages}</span>
                    </div>
                    <div className='flex justify-between items-center gap-2'>
                        <span>Publisher : </span><span className='font-bold'>{publisher}</span>
                    </div>
                    <div className='flex justify-between items-center gap-2'>
                        <span>Year of Publishing : </span><span className='font-bold'>{yearOfPublishing}</span>
                    </div>
                    <div className='flex justify-between items-center gap-2'>
                        <span>Rating :</span><span className='font-bold'>{rating}</span>
                    </div>
                    <div className='flex items-center gap-2'>
                        <button className='btn btn-outline ' onClick={()=>handelMarkAsRead(expectedBook)}>Mark as Read</button>
                        <button className='btn btn-accent' onClick={()=>handelWishList(expectedBook)}>Add to Wishlist</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookDetails;