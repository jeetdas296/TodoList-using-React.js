import { MdDeleteOutline } from "react-icons/md";
import { IoArrowUndoCircleOutline } from "react-icons/io5";

function RowItems({task, delHandler, view}){

    const handleonclick = ((e) => {
        e.preventDefault();
        task.forEach(element => {
            if(task[0] == element){
                delHandler(element);
            }
        });
    });

return(
    <tr className="rowdata">
        {task.map((items) => <td className="rowitems" key={items}>{items}</td> )}
        {view === 'main' ? <td><button className='delete' onClick={(e) => handleonclick(e)}><MdDeleteOutline className="react-icon" /></button></td> : <td><button className='add' onClick={(e) => handleonclick(e)}><IoArrowUndoCircleOutline className="react-icon"/></button></td> }
    </tr>
)
}

export default RowItems;