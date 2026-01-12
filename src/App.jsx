import './App.css';
import Table from './Components/Table';
import CompletedTodo from './Components/CompletedTodo';
import { use, useState } from 'react';

function App() {
  let [todoList, setTodoList] = useState([]);
  let [delTodoList, setDelTodoList] = useState([]);
  const [view , setView] = useState('main');

  const getDelTodoList = (data) => {
    delTodoList = [...delTodoList, data];
    setDelTodoList(delTodoList);
  }

  const updateDelTodoList = (data) => {
    setDelTodoList(data);
  }

  const getPushTodoList = (data) => {
    todoList = [...todoList, data];
    setTodoList(todoList);
  }

  const viewChange = () => {
    if(view === 'main'){
      setView('');
    }
    else{
      setView('main')
    }
  }

return(
  <div className='container'>
  <div className='centerbox'>
    <h1 onClick={viewChange}>Todo App</h1>
    { view === "main" ? <Table getTodoList = {getDelTodoList} todoList={todoList} setTodoList={setTodoList} view={view}/> : <CompletedTodo delTodoList={delTodoList} view={view} addtodo={getPushTodoList} setdel={updateDelTodoList}/>}
  </div>
  </div>
)
}

export default App;
