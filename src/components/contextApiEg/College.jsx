import { useState } from "react";
import Class_ from "./Class_";
import { DataC } from "../DataContext";


export default function College(){
    const [subject, setSubject] = useState("M")
    return (
        <div>
            <select value={subject} name="selectSubject" id="selectSubject" onChange={(event)=> setSubject(event.target.value)}>
                <option value="">Select Subject</option>
                <option value="M">Maths : M</option>
                <option value="S">Science : S</option>
                <option value="E">English : E</option>
            </select>
            <div style={{backgroundColor: "yellow", padding:"20px"}}>

                <DataC.Provider value={subject}>
                    <Class_/>
                </DataC.Provider>
            
            
            </div>

            <button type="submit" onClick={()=> setSubject("")}>Clear Subject</button>

        </div>
    );
}