
import { useReducer } from "react";
const emptydata = {
    name : "",
    id : "",
    dept : "",
    college : ""
}

function reducer(data, action){
    // console.log(data)
    return {...data, [action.type]:  action.value}

}



export default function UseReducerHook(){
    const [state, dispatch] = useReducer(reducer, emptydata)
    console.log(state)
    return (
        <div className="h-90 m-20">
            <div className="flex items-center justify-center flex-wrap">
                <input type="text" onChange={(e)=> dispatch({value: e.target.value, type: "name"})} placeholder="Name"/>
                <input type="text" onChange={(e)=> dispatch({value: e.target.value, type: "id" })} placeholder="ID"/>
                <input type="text" onChange={(e)=> dispatch({value: e.target.value, type: "dept"})} placeholder="Department"/>
                <input type="text" onChange={(e)=> dispatch({value: e.target.value, type: "college"})} placeholder="College"/>
            </div>
            <div className="">
                <h4>{state?.name}</h4>
                <h4>{state?.id}</h4>
                <h4>{state?.dept}</h4>
                <h4>{state?.college}</h4>
            </div>
        </div>

    );
}