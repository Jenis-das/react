import useToggle from './useToggle'

export default function CustomHook(){
    const [status, setStatus] = useToggle(false)
    
    return (
        <>
            {
                status ? <h1> Hi, How are you ?</h1> : null
            }
            <button type="button" onClick={setStatus}>Toggle</button>
            <button type="button" onClick={()=> setStatus(false)}>hide</button>
            <button type="button" onClick={()=> setStatus(true)}>Show</button>

        </>

    );

}