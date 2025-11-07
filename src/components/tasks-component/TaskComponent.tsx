import type {FC} from "react";
import type {IToDo} from "../../types/todo.ts";
import "./task-component.css"

type ToDoProps = {
    task:IToDo;
}

export const TaskComponent:FC<ToDoProps> = ({task}) => {
    return (
        <div className='task'>
            <h3>{task.title}</h3>
            <p>Task completed?  {task.completed ? "Yes" : "No"}</p>
        </div>
    );
};