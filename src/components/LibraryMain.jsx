import { useState } from "react";
import LibraryButton from "./LibraryButton";
import LibraryHeader from "./LibraryHeader";

function LibraryMain(){




const [count, setCount] = useState(0);

function incrementNumber(){
    setCount(count+1);
    console.log("This is the incrmenet value "+ count);
}



return (
        <>
        <LibraryHeader />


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