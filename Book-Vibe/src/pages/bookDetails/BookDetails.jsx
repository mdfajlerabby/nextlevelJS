import React from 'react';
import {use} from 'react';
import { useLoaderData, useParams } from 'react-router';


// const bookPromise = fetch('/booksData.json').then((res) => res.json());

const BookDetails = () => {
    const {bookId:bookParamsId} = useParams();


    // const books = use(bookPromise);
    const books = useLoaderData();

    const expectedBook = books.find((book) => book.bookId == bookParamsId)
    console.log(expectedBook,"expectedBook");

    const {bookId,bookName,author,image,review,totalPages,rating,category,tags,publisher,yearOfPublishing} = expectedBook;
    return (
        <div className="grid grid-cols-2 card lg:card-side bg-base-100  container mx-auto my-5">
            <figure className='p-20 bg-gray-50 rounded-xl'>
                <img
                src={image}
                className='h-[400px],'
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
                        <button className='btn btn-outline'>Read</button>
                        <button className='btn btn-accent'>Wishlist</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookDetails;