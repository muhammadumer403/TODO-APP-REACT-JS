import React from 'react'
import Todo from './Todo'


const TodoContainer = ({ edit, setIsEdit, setInput, todo, setTodo }) => {
  return (
    <div className=' text-white w-[90%] flex flex-col  gap-[2vmax]'>
        {
          todo.map((item,idx)=>
          (
            <Todo
            edit={edit}
            setIsEdit={setIsEdit}
            key={idx}
            setInput={setInput}
            item={item}
            setTodo={setTodo}

            />
          ))}
    </div>
  )
}

export default TodoContainer