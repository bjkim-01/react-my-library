import React, { useEffect, useState } from 'react'
import useMyBookStore from '../store/useMyBookStore';
import { Button } from '@mui/material';

const ContentCard = ({book}) => {

    const [buttonState, setButtonState ]= useState(false)

    const {myBook, addBook} = useMyBookStore();

    const checkMyBook = () => {
        addBook(book.id)
        console.log(buttonState)
        setButtonState(true)
    }
    
    useEffect(()=>{
        console.log("1", buttonState)

    }, [buttonState])


  return (
    <div className='content-card'>
        <div>{book.id}</div>
        <div>{book.bookName}</div>
        <div>{book.author}</div>
        <Button variant={buttonState ? "contained": "outlined"} onClick={checkMyBook}>하트 버튼</Button>
    </div>
  )
}

export default ContentCard