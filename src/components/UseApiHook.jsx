import UseApiHookUser from "./UseApiHookUser"
import { Suspense, use } from "react"

function dataHandler(){
    const data = fetch("https://dummyjson.com/products").then(res => res.json())
    console.log(data)
    return data
}

const data = dataHandler()

export default function UseApiHook(){
    return (
        <Suspense fallback={<h2>Loading...</h2>}>
            <UseApiHookUser data = {data}/>
        </Suspense> 
    )
}