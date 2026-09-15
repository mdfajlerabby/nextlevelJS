import React, { Children, createContext, useContext, useState } from 'react';
import { toast } from 'react-toastify';

export const BookContext = createContext();

const BookProvider = ({children}) => {

    //------

    const [readList,setReadList] = useState([]);
    const [wishList,setWishList] = useState([]);

    const handelMarkAsRead = (currentBook) => {
        // console.log(currentBook,"book")
        setWishList(wishList.filter(book => book.bookId !== currentBook.bookId))
        const isExistingBook = readList.find(book => book.bookId === currentBook.bookId)
        if(isExistingBook){
            toast.error("The book is already exist")
        }else{
            setReadList([...readList,currentBook])
            toast.success(`${currentBook.bookName} is added to Read list`)
        }
        // console.log(currentBook,storedBook,"book")
    }
    const handelWishList = (currentBook) => {
        // console.log(currentBook,"book")

         const isExistInReadList = readList.find((book)=>book.bookId ===currentBook.bookId);

         if(isExistInReadList){
            toast.error("The book is arealy in Read List");
            return ;
         }

        const isExistingBook = wishList.find(book => book.bookId === currentBook.bookId)

        if(isExistingBook){
            toast.error("The book is already exist")
        }else{
            setWishList([...wishList,currentBook])
            toast.success(`${currentBook.bookName} is added to Wish list`)
        }
        // console.log(currentBook,storedBook,"book")
    }

    //-------
    
    const data={
        readList,
        setReadList,
        handelMarkAsRead,
        wishList,
        setWishList,
        handelWishList,
    };
    return <BookContext.Provider value={data}>
        {children}
    </BookContext.Provider>
};

export default BookProvider;