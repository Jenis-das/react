import { useState, useCallback, memo } from 'react'

const ButtonComponent = memo(function ButtonComponent({ commonMethod, children }) {
    console.log("rendering button", children)
    return (
        <div>
            <button onClick={commonMethod}>{children}</button>
        </div>
    );
})
function UseCallBackHook() {
    const [count, setCount] = useState(0)

    const increment = useCallback(() => {
        console.log("Inside increment"); 
        setCount((prevCount) => prevCount + 1)
    },[])
    
    const decrement = useCallback(() => {
        console.log("Inside decrement");
        setCount((prevCount) => prevCount - 1)
    }, [])

    return (
        <div>
            <h1>{count}</h1>
            <ButtonComponent commonMethod={increment}>Increment</ButtonComponent>
            <ButtonComponent commonMethod={decrement}>Decrement</ButtonComponent>
        </div>
    )
}

export default UseCallBackHook