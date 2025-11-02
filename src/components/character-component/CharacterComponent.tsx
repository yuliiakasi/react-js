import type {ISimpson} from "../../model/array.ts";
import type {FC, ReactNode} from 'react';
import './character-component.css'

type CharacterComponentProps = {
    person: ISimpson;
    children?: ReactNode;
};

export const CharacterComponent: FC<CharacterComponentProps> = ({person, children}) => {
    return (
        <>
        <div className='character-info'>{person.name} {person.surname} {person.age} Age</div>
        <div className='character-info'>{children}</div>
        <img className='image' src={person.photo} alt={`${person.name} ${person.surname}`}/>
        </>
    );
};