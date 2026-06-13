import { useContext } from "react";
import {DataC} from "../DataContext"


export default function Subject(){
    
    const subject = useContext(DataC)
    return (
        <div style={{backgroundColor: "green", padding:"20px", color: "white"}}>
            <span>{subject}</span>
        </div>
    );
}