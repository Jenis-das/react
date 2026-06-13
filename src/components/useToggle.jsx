import { useState } from "react";

export default function useToggle(defaultData){
    const [data, setData] = useState(defaultData)

    function setStatus(value){
        console.log(value, data)
        if (typeof value != 'boolean'){
            console.log("if statement")
            setData(!data)
        }else{
            setData(value)
        }

    }

    return [data, setStatus]
}