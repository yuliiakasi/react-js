import {useEffect, useState} from "react";
import type {IToDo} from "../../types/todo.ts";
import {getToDo} from "../../services/api.service.ts";
import {TaskComponent} from "../tasks-component/TaskComponent.tsx";
import './tasks-component.css'

const TasksComponent = () => {
    const [tasks, setTasks] = useState<IToDo[]>([])
    useEffect(() => {
        getToDo()
            .then(response => {
                setTasks(response)
            });
    }, []);
    return (
        <div className='tasks'>
            {tasks.map(task =>(
                <TaskComponent key={task.id} task={task} />
            ))}
        </div>
    )
};

export default TasksComponent;