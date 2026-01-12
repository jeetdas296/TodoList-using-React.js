import { useState } from "react";
import RowData from "./RowData";
import Message from "./Message";
import { IoAddCircleOutline } from "react-icons/io5";

function Table ({getTodoList, todoList, setTodoList, view}){

  const priority = ["High","Medium","Low"];

  const [titleValue, setTitleValue] = useState('');
  const [selectedDateIso, setSelectedDateIso] = useState('');
  const [priValue, setPriValue] = useState('High');

  const formatIsoToDDMMYYYY = (dateStr) => {
  if (!dateStr) return '';
  const [year, month, day] = dateStr.split('-');
  return `${day}-${month}-${year}`;
 }

  const todotitle = ((e) =>{
    setTitleValue(e.target.value);
  });

  const todoDate = ((e) =>{
    console.log(e.target.value);
    setSelectedDateIso(e.target.value);
  });

  const todoPri = ((e) =>{
    setPriValue(e.target.value);
  });

  function addtodo(e){
    e.preventDefault();
    if(titleValue.length === 0 || selectedDateIso.length === 0){
      alert("First enter The Value");
    }
    else{
    const formattedDate = formatIsoToDDMMYYYY(selectedDateIso);
    let newtodo = {
      TodoName: titleValue,
      DueDate: formattedDate,
      pri: priValue
    }
    todoList = [...todoList, newtodo];
    setTodoList(todoList);
    setTitleValue('');
    setSelectedDateIso('');
    }}

    const itemDeleteHandler = (del) => {
      todoList.forEach(element => {
        if(element.TodoName == del){
        const updatedTasks = todoList.filter(task => task.TodoName !== del);
        setTodoList(updatedTasks);
        let deletedTasks = todoList.filter(task => task.TodoName === del);
        getTodoList(deletedTasks[0]);
        }
      });
    }

    return(
      <div className="table-responsive">
    <table>
      <tbody>
      <tr>
        <th><input type='text' value={titleValue} onChange={todotitle} placeholder='Enter the Task' required ></input></th>
        <th><input type='date' value={selectedDateIso} onChange={todoDate} required></input></th>
        <th><select id="priority" value={priValue} onChange={todoPri} name="Priority">
          {priority.map((p) => <option value={p} key={p}>{p}</option>)}
            </select>
        </th>
        <th><button className='add' onClick={(e) => addtodo(e)}><IoAddCircleOutline className="react-icon" /></button></th>
      </tr>
      <RowData key={todoList} data={todoList} delHandler ={itemDeleteHandler} view={view}></RowData>
      </tbody>
    </table>
    {todoList.length === 0 && <Message msg={'No Todo is Avaivalbe'}/>}
    </div>
    );
}

export default Table;