import React from 'react';
import { FaRegStar } from "react-icons/fa";
import { Link } from 'react-router';


const BookCard = ({books}) => {
    return (
            <Link to={`/bookDetails/${books.bookId}`} className="card bg-base-100 shadow-sm">
                        <figure className='p-5'>
                            <img
                            src={books.image}
                            alt="{books.bookName}" className='rounded-2xl h-[250px]' />
                        </figure>
                        <div className="card-body">
                            <div className='flex items-center gap-2'>
                                {books.tags.map((tag,ind)=> (
                                <div key={ind} className="badge badge-soft badge-success font-bold">{tag}</div>
                            ))}
                            </div>
                            <h2 className="card-title font-bold text-2xl">
                            {books.bookName}
                            </h2>
                            <p className='font-semibold text-lg'>By : {books.author}</p>
                            <div className="card-actions justify-between border-t border-dashed border-gray-300 pt-4">
                            <div className="font-semibold ">{books.category}</div>
                            <div className="font-semibold flex gap-2 items-center">{
                        books.rating}<FaRegStar /></div>
                            </div>
                        </div>
        </Link>
    );
};

export default BookCard;