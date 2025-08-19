import React, { useState } from 'react'

const Form = ({edit,setIsEdit,input,setInput,setTodo}) => {

const handleSubmit = (e)=>{
 e.preventDefault();

 if(!edit){

    if(input.trim() !== "") {
        setTodo((prev)=>[
            ...prev,
            {
                id:Math.floor(Math.random() * 6022),
                text:input,
            },
        ]);
    }
    
 }
 else{
        if(input.trim() !== ""){
            setTodo((prev)=>
              prev.map((item)=>
                 item.id === edit ? {...item,text:input}:item
              )  
            );
            setIsEdit(false);
        }
    }
    setInput("");
};
    

  return (
    <div className=' w-full flex items-center justify-center'>
        <form onSubmit={handleSubmit} className='   flex w-[90%] items-center  justify-between '>
            <input
            value={input}
            type="text" placeholder='Enter todo' onChange={(e)=>setInput(e.target.value)} className='w-[80%]  bg-front text-white outline-zinc-50 outline-[0.5px] focus:outline-[1.5px]  rounded-[5px] p-[1vmax]' />
            <button className='w-[15%] bg-front p-[1vmax] rounded-[10px] text-white hover:text-zinc-500 cursor-pointer ' type='submit' >Submit</button>
        </form>
    </div>
  )
}

export default Form