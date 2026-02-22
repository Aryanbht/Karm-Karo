import React, { useState } from 'react';

const TodoListItems = ({ value, indexNumber, todolist, setTodolist }) => {
  let [status, setStatus] = useState(false);

  let deleteRow = () => {
    let finalData = todolist.filter((v, i) => i !== indexNumber);
    setTodolist(finalData);
  };

  let checkStatus = () => {
    setStatus(!status);
  };

  return (
    <li
      className={status ? 'completetodo' : ''}
      onClick={checkStatus}
    >
      {indexNumber + 1}. {value}

      <span
        onClick={(e) => {
          e.stopPropagation();  // 🔥 prevents toggle when deleting
          deleteRow();
        }}
      >
        &times;
      </span>
    </li>
  );
};

export default TodoListItems;