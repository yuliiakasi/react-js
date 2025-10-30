import './course-component.css'
import type {FC} from "react";
import type {CourseModel} from "../../model/coursemodel.ts";

type PropsType = {
    course: CourseModel;
}

export const CourseComponent: FC<PropsType> = ({course}) => {
    return (
        <li>{course.title} {course.monthDuration}</li>
    );
};