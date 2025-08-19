import React from 'react'
import { MdModeEdit } from 'react-icons/md'
import { RiDeleteBinLine } from 'react-icons/ri'

const Todo = ({ edit, setIsEdit, input, setInput, setTodo, item }) => {
  const handleUpdate = (id, text) => {
    setIsEdit(id);
    setInput(text);
  };

  const handleDelete = (id) => {
    setTodo((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className='p-[1.5vmax] flex justify-between items-center rounded-[10px] bg-front'>
      {edit === item.id ? (
        <span className='text-orange-500'>Edit in progress</span>
      ) : (
        <>
          <h5>{item.text}</h5>
          <div className='flex gap-[1vmax]'>
            <button
              onClick={() => handleUpdate(item.id, item.text)}
              className='bg-green-600 p-[1vmax] px-[1vmax] rounded-[10px] text-white hover:bg-green-700 cursor-pointer'
            >
              <MdModeEdit />
            </button>
            <button
              onClick={() => handleDelete(item.id)}
              className='bg-red-500 p-[1vmax] rounded-[10px] text-white hover:bg-red-700 cursor-pointer'
            >
              <RiDeleteBinLine />
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Todo;
