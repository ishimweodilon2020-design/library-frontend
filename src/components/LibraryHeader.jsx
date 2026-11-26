import { Link } from "react-router"

function LibraryHeader() {

    const libraryHeader = "LIBRARY MANAGEMENT SYSTEM"

    return(
        
        <>
        <header>
            <div> {libraryHeader}</div>
            <nav>
                <Link to="/main" style ={{paddingRight: '10px'}}>Dashboard</Link>
                <Link to="/" style ={{paddingRight: '10px'}}>Login</Link>
                <Link to="/office" style ={{paddingRight: '10px'}}>Office</Link>
            </nav>
        </header>
        </>

    )
}

export default LibraryHeader