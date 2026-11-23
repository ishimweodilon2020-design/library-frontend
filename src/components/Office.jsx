import { useState } from "react"
import axios from "axios"
import LibraryButton from "./LibraryButton";

function Office(){

    const[officeName , setOfficeName] = useState("");
    const[officeNmbr,setOfficeNmbr] = useState("");

    async function saveOffice() {
        try {
            const response = await axios.post("http://localhost:8082/api/offices/save", {
                    name: officeName,
                    officeNumber: Number(officeNmbr)
                }
            );

            if (response.status == 201){
                alert("save successfully");
            }
            else {
                alert("office is not saved");
            }
        }
        catch (error) {
            alert("Error occurred while saving office");
        }
    }

    async function deleteOffice() {
        try {
            const response = await axios.delete(`http://localhost:8082/api/offices/deletebyNumber/${officeNmbr}`);

            if (response.status == 200) {
                alert("Office deleted successfully");
            }
        }
        catch (error) {
            alert("Not deleted");
        }
    }

    return (
        <div>
            <h1>SAVE OFFICE</h1>

            <label>OFFICE NAME:</label>
            <input type="text"onChange={e=>setOfficeName(e.target.value)} /><br/>
            <label>OFFICE NUMBER:</label><input type="number"onChange={e=>setOfficeNmbr(e.target.value)} />
            <LibraryButton buttonAction={saveOffice}buttonLabel="SAVE" />

            <h2>DELETE OFFICE</h2>
            <input type="number" placeholder="Office Number" onChange={e=>setOfficeNmbr(e.target.value)}/>
            <LibraryButton buttonAction={deleteOffice}buttonLabel="DELETE" />
        </div>
    )
}

export default Office