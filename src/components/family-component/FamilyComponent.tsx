import {type ISimpson, simpsons} from "../../model/array.ts";
import {CharacterComponent} from "../character-component/CharacterComponent.tsx";
import './family-component.css'

export const FamilyComponent = () => {
    return (
        <div className='family-card'>
            {simpsons.map((person:ISimpson) => (<CharacterComponent person={person}>{person.info}</CharacterComponent>))}
        </div>
    );
};