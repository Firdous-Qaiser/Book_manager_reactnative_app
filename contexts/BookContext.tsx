import { createContext, ReactNode, useState } from "react";
import { databases } from "../lib/appwrite";
import { ID, Permission, Role, Query } from "react-native-appwrite";
import { useUser } from "../hooks/useUser";

const DATABASE_ID = "6aa5d7e7001ed786d62a";
const TABLE_ID = "collections_of_Books";

export type Book = {
  id: string;
  image: string | null;
  title: string;
  author: string;
  rating: number | null;
  access: string | null;
  bookLink: string | null;
  totalPages: number | null;
  description: string | null;
  status: string | null;
  lastOpened: string | null;
  sessions: number | null;
  $createdAt?: string;
};

type BooksContextType = {
  books: Book[];
  createBook: (data: Book) => Promise<void>;
  fetchBooks: () => Promise<void>;
  openBook: (bookId: string, status: string) => Promise<void>;
  completedBooks: (bookId: string, status: string) => Promise<void>;
  calculateStreak: (books: Book[]) => number;
};

/*
    createContext() = Create a shared space where the Book-related data is stored
    Bookscontext = is the name of the space
    BooksProvider = a component that gives access inside the Bookscontext,
    going to wrap the React components.
    Promise<void> = This Func has a void return type.
*/

export const BooksContext = createContext<BooksContextType | null>(null);

export function BooksProvider({ children }: { children: ReactNode }) {
  const [books, setBooks] = useState<Book[]>([]);
  const { user } = useUser();
    
  {/*
    ****************************************************************
    ********************Updating Book Status************************
    ****************************************************************
  */}

  {/*
      List of documents = collection of book that user create

      List of Documents in Appwrite are not the same as Book[]
      array of object in Typescript

      We create one new book in Appwrite, Appwrite gives us back
      a document object in response, we then convert book object
      from that response

      set the Book state updater
  */}

  async function createBook(data: Book): Promise<void> {
    if (!user) {
      return;
    }

    const response = await databases.createDocument(
      DATABASE_ID,
      TABLE_ID,
      ID.unique(),
      {
        image: data.image,
        title: data.title,
        author: data.author,
        rating: data.rating,
        access: data.access,
        bookLink: data.bookLink,
        totalPages: data.totalPages,
        description: data.description,       
        userId: user.$id,
        status: data.status,
        lastOpened: data.lastOpened,
        sessions: data.sessions,
      },
      [
        Permission.read(Role.user(user.$id)),
        Permission.update(Role.user(user.$id)),
        Permission.delete(Role.user(user.$id)),
      ]
    );

    const newBook: Book = {
      id: response.$id,
      image: response.image,
      title: response.title,
      author: response.author,
      rating: response.rating,
      access: response.access,
      bookLink: response.bookLink,
      totalPages: response.totalPages,
      description: response.description,
      status: response.status,
      lastOpened: response.lastOpened,
      sessions: response.sessions,
      $createdAt: response.$createdAt,
    };

    setBooks((prevBooks) => [...prevBooks, newBook]);

    /*
        Take existing books, keep them in array with adding new book,
        update the books
    */
  }

  {/*
  ****************************************************************
  ********************Updating Book Status************************
  ****************************************************************
  */}

  {/*
    Perform update operations on database

    {
      status: status
    } 
    This will tell Appwrite which field to update, save 
     the status received by Func.

     Update the book state updater, Keep all the old books
     /prev books, with map iterate over one by one when id
     matches.

     when id matches, keep all the book details as it is, only
     update the status 'Reading'

     But if the book id is not correct, keep the book as it is
    
  */}

  async function openBook(bookId: string, status: string): Promise<void> {
    if (!user) {
      return;
    }

    try {
      // Get the current book
      const currentBook = books.find(
        (book) => book.id === bookId
      );

      if (!currentBook) {
        return;
      }

      // Current time
      const now = new Date().toISOString();
      
      {/*
          If currentBook.sessions has number use that,
          if it is undefiend or null, use conditional 0,
          after increase the number by 1 everyTime the 
          Func called
      */}

      const session =  ( currentBook.sessions || 0 ) + 1;

      const response = await databases.updateDocument(
        DATABASE_ID,
        TABLE_ID,
        bookId,
        {
          lastOpened: now,
          sessions: session,
          status: status,
        }
      );

    // Update local state
    setBooks((prevBooks) =>
      prevBooks.map((book) =>
        book.id === bookId
          ? {
              ...book,
              lastOpened: response.lastOpened,
              sessions: response.sessions,
              status: response.status,
            }
          : book
      )
    );
  } 
  
  catch (error: any) {
    console.error( "Error updating book:", error.message );
  }
}

async function completedBooks(bookId: string, status: string): Promise<void> {
  if (!user) {
    return;
  }
  try {
    const response = await databases.updateDocument(
      DATABASE_ID,
      TABLE_ID,
      bookId,
      {
        status: status,
      }
    );

    // Update local state
    setBooks((prevBooks) =>
      prevBooks.map((book) =>
        book.id === bookId
          ? {
              ...book,
              status: response.status,
            }
          : book
      )
    );
  } catch (error: any) {
    console.error("Error completing book:", error.message);
  }
}

    {/*
    ****************************************************************
    ********************Fetching Books******************************
    ****************************************************************
    */}

  /*
      Appwrite Database returns a List of document (Books) craeted
      by users from collection (Table).

      await:- Pause the JavScript Func execution until data returned
      from database server

      Appwrite not only returns the Books array instead returns object
      containing doc+meta.

      Used response.document to tell that React State excepts an array
      of Books not object.
  */

  async function fetchBooks() {
    if (!user) return;

    try {
      const response = await databases.listDocuments(
        DATABASE_ID,
        TABLE_ID,
        [
          Query.equal("userId", user.$id),
        ]
      );

      const books: Book[] = response.documents.map((document) => ({
        id: document.$id,
        image: document.image,
        title: document.title,
        author: document.author,
        rating: document.rating,
        access: document.access,
        bookLink: document.bookLink,
        totalPages: document.totalPages,
        description: document.description,
        status: document.status,
        lastOpened: document.lastOpened,
        sessions: document.sessions,
        $createdAt: document.$createdAt,
      }));

      setBooks(books);
    } catch (error: any) {
      console.error(error.message);
    }
  }

  {/*
    Calculate how many days in a row the user has read 
    
    Logic = get astOpened date for every book, remove books where lastdate is null,
    remove duplicate dates [using new Date], and sort in reverse newest come First

    Conversion = convert and split the ISO date and time string into Y-M-D FORMAT 
    using split method 
              Exp = 2026-10-04T15:30:00
                              ↓ split("T")
              ["2026-10-04", "15:30:00"]
                      [0]  ↓   [1]
              "2026-10-04"


    How the Condition works:=
          Go backwards one day for each loop
              i = 0 → today
              i = 1 → yesterday
              i = 2 → day before yesterday

              Expample
              i=0 = 4 oct
              i=1 = 3 oct
              i=2 = 2 oct

    Result =
          4th ✅
          3rd ✅
          2nd ✅
          1st ❌ break condition works here
    
  */}

  const calculateStreak = (books: Book[]) => {
    const dates = books
      .map((book) => book.lastOpened)
      .filter(Boolean) // Remove books where lastOpened is null
      .map((date) => new Date(date!).toISOString().split("T")[0]); // Convert the date into YYYY-MM-DD format
    const uniqueDates = [...new Set(dates)].sort().reverse();
    let streak = 0;
    const today = new Date(); // get today date
    for (let i = 0; i < uniqueDates.length; i++) { //check each date 1 by 1
      const date = new Date(today); // start with today's date
      date.setDate(today.getDate() - i); // i=0 today, i=1 Yesterday date, i=3 day before date
      const expectedDate = date.toISOString().split("T")[0];
      if (uniqueDates[i] === expectedDate) {  // Check if the user opened a book on this date
        streak++;
      } else {
        break; // A day is missing, so the consecutive streak has ended
      }
    }
    return streak; // Return the final streak number
  };

  return (
    <BooksContext.Provider
      value={{ books, createBook, fetchBooks, openBook, completedBooks, calculateStreak }}>
      {children}
    </BooksContext.Provider>
  );
}