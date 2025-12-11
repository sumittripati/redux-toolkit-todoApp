import React from 'react'
import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removetodo, updatetodo } from '../redux/todoSlice'


const AlltodoList = () => {
    const [edit, setEdit] = useState(false);
    const [text, setText] = useState();
    const [id, setId] = useState();


    // const [open, setOpen] = useState(false);

    let todos = useSelector((state) => state.Mytodos.Alltodo);
    let dispatch = useDispatch();

    const handleDelete = (id) => {
      console.log("id",id);
      dispatch(removetodo(id))
    }

    const handleUpdate = (todo) => {
      console.log("id",todo);
      setEdit(true);
      setText(todo.text)
      setId(todo.id)
    }

    const handleEditSubmit = (e) => {
      e.preventDefault();
      dispatch(updatetodo({id: id, text: text}))
      setEdit(false);
    }

  return (
    <div>

    {edit && (
       <div className="popup">
          <h3>Add Task</h3>
          <form onSubmit={handleEditSubmit}>
            <input type="text" placeholder="Write task..." value={text} onChange={(e)=>setText(e.target.value)} name="text" required/>
            <button type="submit">Submit</button>
          </form>
        <button onClick={()=>setEdit(false)}>close</button>
        </div> 
    )}
      <h1>All ToDo List</h1>
      <table>
        <thead>
          <tr>
            <th>Task</th>
            <th>status</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>
        <tbody>
          {todos.map((todo)=>{
            return(
              <tr key={todo.id}>
                <td>{todo.text}</td>
                <td>{todo.complete ? "complete" : "pending"}</td>
                <td><button onClick={()=>handleUpdate(todo)}>Edit</button></td>
                <td><button onClick={()=>handleDelete(todo.id)}>Delete</button></td>
            </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default AlltodoList



