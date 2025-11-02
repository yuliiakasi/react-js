import {coursesArray, type ICourse} from "../../model/array.ts";
import {CourseComponent} from "../course-component/CourseComponent.tsx";
import './courses-array-component.css'

export const CoursesArrayComponent = () => {
    return (
        <div className='cards'>
            {coursesArray.map((course: ICourse, index) => (
                <CourseComponent key={index} course={course} />
            ))}
        </div>
    );
};
