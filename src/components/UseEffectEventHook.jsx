import { useEffect, useEffectEvent, useState } from "react"

export default function UseEffectEventHook(){
    const [count, setCount] = useState(0)

    const countController = useEffectEvent(() => {
        setCount(count + 1)
    })
    
    useEffect(()=>{
        const interval = setInterval(() => countController(), 1000)
        console.log(interval)
        return () => clearInterval(interval)
    }, [])
    return (
        <div>
            <h1>{count}</h1>
        </div>
    )
}