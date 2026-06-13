import React, { useMemo, useState } from 'react'

function Expensive(){
    const expensiveData  = () => {
        let sum = 0;
        for (let i = 0; i < 1000000000; i++){
            sum = sum + 1;
        }

        console.log(sum)
        return sum;
    }

    const sum = useMemo(()=> {
        return expensiveData()
    }, [])
    
    return (
        <h1>
            {sum}
        </h1>
    );
}

function UseMemoHook() {
    const [count, setCount] = useState(0)
  
    return (
        <div>
            <h1>USE MEMO HOOK</h1>
            <button onClick={()=> setCount(count + 1)}>{count}</button>
            <Expensive></Expensive>
        </div>
    )
}

export default UseMemoHook