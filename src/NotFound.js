import { Link } from "react-router-dom/cjs/react-router-dom.min";
const Notfound = () => {
    return ( 
        <div className="not-found">
            <h2>Sorry</h2>
            <p>This page is not available</p>
            <Link to='/'>Back to Home Page</Link>
        </div>
     );
}
 
export default Notfound;