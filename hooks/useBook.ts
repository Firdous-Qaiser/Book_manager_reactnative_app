import { useContext } from "react";
import { BooksContext } from "../contexts/BookContext";

{/*
    ============Reason to use custom hook===================
        
        custom hook makes using the context cleaner and easier
        Just write the context code at once, after that only a 
        one Line code in file that wanted to use the bookcontext.

        const { createBook } = useBook()
 
*/}

export function useBook() {
const context = useContext(BooksContext)

if(!context) {
    throw new Error('useBooks must be used within a BooksProvider');   
}
    return context
}