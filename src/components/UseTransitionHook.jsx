import { useTransition } from "react";

export default function UseTransitionHook(){
    const [pending, startTransition] = useTransition();
    
    function callServer(){
        startTransition(async () => {
            await new Promise((res) => setTimeout(res, 2000)) 
        })
    }
    return (
        <>  
        <h1>use Transition</h1>
            <button onClick={callServer} disabled={pending}>Click Me</button>    
        </>
    )
}