import { useState } from "react";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";
const Create = () => {
  const [title, setTitle] = useState(' ');
  const [body , setBody ] = useState(' ');
  const [authors ,setAuthors] = useState('');
  const [isPending,setisPending] = useState(false);
  const history = useHistory();
  const handleSubmit=(e)=>{
    /*to prevent refreshhing  */
    e.preventDefault();
    const blog ={title,body,authors}
    setisPending(true);
    fetch('http://localhost:8000/blogs',
      {
        method: 'POST',
        header: {'content-type':'application.JSON'},
        body : JSON.stringify(blog)
      }
    )
    .then(()=>{
       history.push('/');
      }
    )
    
    

  }

  
  return(
    <div className="create">
        <h2>Add New Blog</h2>
        <form onSubmit={handleSubmit}>
            <label>Blog Title :</label>
            <input type ='text ' required value={title} onChange={(e)=> setTitle(e.target.value)}/>
            <label>Blog Body :</label>
            <textarea required value={body} onChange={(e)=> setBody(e.target.value)}></textarea>
            <label>Blog author :</label>
            <select value={authors} onChange = {(e)=> setAuthors(e.target.value)}>
               <option value ='mario' > mario</option>
               <option value = 'martin'> martin</option>
               <option value='marco'>marco</option>

               
            </select>
            { !isPending && <button >Add blog</button>}

            
            {isPending && <button disabled >Adding the blog...</button>}
            
            
        </form>
          
    </div>
  );
}
export default Create;