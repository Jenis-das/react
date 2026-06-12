import { useState, Activity } from "react"

function MYForm(){
    return (
        <div>
            <h1>Form Data</h1>
            <input type="text" placeholder="enter input"/>
        </div>
    )
}


function Home(){
    return (
        <h1>Home</h1>
    )

}


// Activity wrapper helps to preserve the state or data
export default function ActivityWrapper(){
    const [status, setStatus] = useState(false)     

    return (
        <div>
            <button onClick={()=> setStatus(true)}>Home</button>
            <button onClick={()=> setStatus(false)}>Form</button>
            
            {/* In this way everything clears nothing holds the data   */}
            {/* {
                status ? <Home/> : <MYForm/>
            } */}

            <Activity mode={status == true ? 'visible' : 'hidden'} >
                <Home/>
            </Activity>
            <Activity mode={status === false ? 'visble' : 'hidden'} >
                <MYForm/>
            </Activity>
            
        </div>
    );
}