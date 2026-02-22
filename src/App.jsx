import React, { useState } from 'react';
import './App.css';
import TodoListItems from './components/TodoListItems';

const App = () => {
  let [todolist, setTodolist] = useState([]);

  let saveToDoList = (event) => {
    event.preventDefault();

    let todoName = event.target.todoName.value;

    if (!todolist.includes(todoName)) {
      let finalDolist = [...todolist, todoName];
      setTodolist(finalDolist);
      event.target.todoName.value = "";
    } else {
      alert("Karm Already Exists.....");
    }
  };

  let list = todolist.map((value,index)=>{
    return(
       <TodoListItems value = {value} key={index} indexNumber = {index}
       todolist = {todolist} setTodolist = {setTodolist}/>
    )
  })
  return (
    <div className="mylist">
      <h1>Karm Karo</h1>

      <form onSubmit={saveToDoList}>
        <input type="text" name="todoName" />
        <button type="submit">Save</button>
      </form>

      <ul>
       {list}
      </ul>
    </div>
  );
};

export default App;