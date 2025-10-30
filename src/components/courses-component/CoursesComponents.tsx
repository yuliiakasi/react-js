import './courses-component.css'
import {coursesAndDurationArray} from "../../../arrays.ts";
import type {CourseModel} from "../../model/coursemodel.ts";
import {CourseComponent} from "../course-component/CourseComponent.tsx";

export const CoursesComponents = () => {

    return (
        <ul>
            {
                coursesAndDurationArray.map((course:CourseModel) => {
                    return <CourseComponent course = {course}/>
                })
            }
        </ul>
    );

}