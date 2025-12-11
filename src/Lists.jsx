// import React from 'react'
// import { useSelector } from 'react-redux'
// // import { removetodo, updatetodo } from './redux/todoSlice.js'

// const Lists = () => {
//     let todos = useSelector((state) => state.Mytodos.Alltodo);
//     // let dispatch = useDispatch();

//   return (
//     <div>
//       <table>
//         <thead>
//           <tr>
//             <th>Task</th>
//             <th>status</th>
//             <th>Edit</th>
//             <th>Delete</th>
//           </tr>
//         </thead>
//         <tbody>
//           {todos.map((todo)=>{
//             <tr key={todo.id}>
//                 <td>{todo.text}</td>
//                 <td>{todo.complete ? "complete" : "pending"}</td>
//                 <td><button>Edit</button></td>
//                 <td><button>Delete</button></td>
//             </tr>
//           })}
//         </tbody>
//       </table>
//     </div>
//   )
// }

// export default Lists
