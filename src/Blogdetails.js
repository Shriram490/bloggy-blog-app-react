import { useParams } from "react-router-dom/cjs/react-router-dom.min";
import useFetch from "./usefetch";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";



const Blogdetails = () =>{
    const {id} = useParams();
    const {data: blogs ,isPending , error} = useFetch('http://localhost:8000/blogs/'+id);
    const history = useHistory();
    const handleDelete =() =>{
    fetch('http://localhost:8000/blogs/'+blogs.id,{
        method : 'DELETE'
    })
    .then(()=>{
        history.push('/');
    })
    }
    return(
        <div className="blog-details">
           { isPending && <div>Loading...</div>}
           {error && <div>{error}</div>}
           {blogs && 
          (<article>
                <h2>{blogs.title}</h2>
                <p>Written By {blogs.authors}</p>
                <div> 
                    {blogs.body}
                </div>
                <button onClick={handleDelete}>Delete</button>
           </article>
           )}
            
        </div>);
    
}
export default Blogdetails;