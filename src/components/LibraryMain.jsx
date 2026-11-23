import { useState } from "react";
import LibraryButton from "./LibraryButton";

function LibraryMain(){




const [count, setCount] = useState(0);

function incrementNumber(){
    setCount(count+1);
    console.log("This is the incrmenet value "+ count);
}
    const books =[
{
    code:"soft1",
    name:"software engineering",
    price: 100

},
{
    code:"Math1",
    name:"math eng",
    price: 200

},
{
    code:"Micro1",
    name:"microeconomics",
    price: 400

},

    ]


const totalPrice = books.reduce((sum, book) => sum + book.price, 0);


return (
        <>
            <div>
                <h2>The list of available books</h2>
                <div>{books.length > 0 ? (
  <ul>
        {books.map((book) => (
      <li key={book.code}>
        {book.code} - {book.name} - ${book.price}
      </li>
    ))}
  </ul>
) : (
  <p>No books available.</p>
)}</div>
            </div>

    <div>{books.length > 0 && (
  <div>The total price for {books.length} books is ${totalPrice}</div>
)}</div>

<div> <main>
    <h2>
        <LibraryButton buttonLabel="Increment" 
         buttonAction={incrementNumber}></LibraryButton>
         <div>Increment value is {count}</div>
    </h2>
    </main></div>
        </>
    
)


}

export default LibraryMain;