import { useState } from "react";

export default function UpdateArray(){
    const [data, setData] = useState([1, 2, 3, 4])
    // To change the last element

    function handleLastElement(event){
        data[data.length - 1] = event.target.value
        console.log(data)
        setData([...data])
    }

    return (
        <>
            {
                data.map((item, index) => {
                    return <h1 key={index}> {item}</h1>
                })
            }        
            <input type="text" onChange={handleLastElement}/>
        </>
    );
} 