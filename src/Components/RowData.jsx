import RowItems from "./RowItems";

function RowData({data, delHandler, view}){

return(
    <>
    {data.map((items) => (<RowItems key={[items.TodoName, items.DueDate, items.pri]} task={[items.TodoName, items.DueDate, items.pri]} delHandler={delHandler} view={view} > </RowItems>))}
    </>
)

}

export default RowData;