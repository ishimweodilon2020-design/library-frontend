import {useState , useEffect} from 'react';
import axios from 'axios';
import LibraryButton from './LibraryButton';

 function OfficeList() {

    const [offices, setOffices] = useState([]);
    const [search , setSearch] = useState('');
    const [loading , setLoading] = useState(true);}

    useEffect (() => { loadOffices(); }, []);


    async function loadOffices() {
        setLoading(true);
        try {
            const response = await axios.get('http://localhost:8082/api/offices');
            setOffices(response.data);
        } catch (error) {
            alert ('Failed to load offices');
        } finally {
            setLoading(false);
        }
    }

    async function deleteOffice(officeNumber) {
        if (!window.confirm(`Delete office ${officeNumber}?`)) {
            return;
        }
        try {
            const response = await axios.delete(`http://localhost:8082/api/offices/deletebyNumber/${officeNumber}`);    
        } catch (error) {
            alert('office not deleted');
        }
    }

     const keyword = search.toLowerCase();
     const filteredOffices = offices.filter(office => office.name.toLowerCase().includes(keyword) || 
     String(office.officeNumber).toLocaleLowerCase().includes(keyword));

     return (
        <div>
            <h1>OFFICE LIST</h1>
            <label>SEARCH:</label>
            <input type="text" placeholder='Search by name or number' onChange={e => setSearch(e.target.value)} />
            <p>{filteredOffices.length} of {offices.length} offices</p>

            <table border="1">
                <thead>
                    <tr>
                        <th>OFFICE NAME</th>
                        <th>OFFICE NUMBER</th>
                        <th>ACTIONS</th>
                    </tr>   

                </thead>
                <tbody>
                    {loading ? (
                        <tr>
                            <td colSpan="3">Loading...</td>
                        </tr>
                    ) : (
                        filteredOffices.map(office => (
                            <tr key={office.officeNumber}>
                                <td>{office.name}</td>
                                <td>{office.officeNumber}</td>
                                <td>
                                    <LibraryButton text="Delete" onClick={() => deleteOffice(office.officeNumber)} />
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
     )
    export default OfficeList
