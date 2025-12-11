import { useState } from "react";
import "./Addtask.css"
import { useSelector, useDispatch } from "react-redux";
import { addtodo } from "../redux/todoSlice"

export default function Addtask() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");

  let dispatch = useDispatch();

  const handleSubmit = (e)=>{
    e.preventDefault()
    // let todo = {id: Date.now(), text: text, completed: false}
    // dispatch(addtodo(todo))
    dispatch(addtodo({id: Date.now(), text: text, completed: false}))
    console.log(text);
    setText("")
    setOpen(false)
  }

  return (
    <div>
      <button onClick={() => setOpen(true)}>Add Task</button>

      <div className={open ? "overlay" : " "}></div>

      {open && (
        <div className="popup">
          <h3>Add Task</h3>
          
          <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Write task..." value={text} onChange={(e)=>setText(e.target.value)} name="text" required/>
            <button type="submit">Submit</button>
          </form>
        <button onClick={()=>setOpen(false)}>close</button>
        </div>
      )}
    </div>
  );
}


