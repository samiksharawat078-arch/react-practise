import useFetch from "../hooks/useFetch";

function RemoteTodos(){
    const { data, loading, error } = useFetch(
             "https://jsonplaceholder.typicode.com/todos?_limit=5"
    );

    if(loading) return <p>loading...</p>
    if(error) return <p>{error}</p>

      const todos = Array.isArray(data) ? data : [];

    return(
        
        <ul>
            {todos.map((todo) =>{
              return  <li key={todo.id}>{todo.title}</li>
            })}
        </ul>
    
    );
}
export default RemoteTodos;