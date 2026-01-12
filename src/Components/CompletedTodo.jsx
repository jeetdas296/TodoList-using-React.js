import RowData from "./RowData";
import Message from "./Message";

function CompletedTodo({delTodoList, view, addtodo, setdel}){

    const delHandler = (del) => {
        
      delTodoList.forEach(element => {
        if(element.TodoName == del){
        const updatedTasks = delTodoList.filter(task => task.TodoName === del);
        addtodo(updatedTasks[0]);
        let deletedTasks = delTodoList.filter(task => task.TodoName !== del);
        setdel(deletedTasks);
        }
    });
    }
return <div className="table-responsive">
    <table>
      <tbody>
        <RowData key={delTodoList} data={delTodoList} view={view} delHandler={delHandler} ></RowData>
    </tbody>
    </table>
    {delTodoList.length === 0 && <Message msg={'No Todo is Deleted'}/>}
    </div>
}

export default CompletedTodo;