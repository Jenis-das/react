import { useFormStatus } from "react-dom";

function ChildComponent(){
    const {pending} = useFormStatus()
    return (
        <div>
            <input type="text" placeholder="username"/>
            <input type="text" placeholder="password"/>
            <button type="submit" disabled={pending}>Submit</button>
        </div>
    );
}




export default function UseFormStatusL(){
    
    async function formHandler(){
        await new Promise(res => setTimeout(()=>res(),2000))
        console.log("Form Submitted")
    }
    
    
    
    return (
        <>
            <form action={formHandler} >
                <ChildComponent/>
            </form>
        </>
    );
}