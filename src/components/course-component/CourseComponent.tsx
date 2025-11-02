import type {FC} from "react";
import type {ICourse} from "../../model/array.ts";
import './course-component.css'

type CourseComponentProps = {
    course: ICourse;
}

export const CourseComponent: FC<CourseComponentProps> = ({course}) => {
    return (
        <div className='card'>
            <h1>{course.title}</h1>
            <div>Duration {course.monthDuration}</div>
            <div>Hours {course.hourDuration}</div>
            <ul>{course.modules.map(value => {
                return (<li key={value}>{value}</li>)
            }
            )}</ul>
        </div>
    )
}