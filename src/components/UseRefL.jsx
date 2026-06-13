import { useRef, useState } from "react"


export default function UseRefL(){
    const [colorToggeler, setColorToggeler] = useState(false);


    const dataStyle = {
        border: "1px solid black",
        borderRadius : "5px",
        padding : "30px",
        Width : "200px",
        Height : "100px"
    }
    
    const dataRef = useRef(null);

    const dataHandler = (colorToggeler) =>{
        if (colorToggeler){
            setColorToggeler(!colorToggeler)
            dataRef.current.style.borderColor = "red";
        }else{
            setColorToggeler(!colorToggeler)
            dataRef.current.style.borderColor = "black";
        }
    }  
    

    return (
        <>
            <div ref={dataRef} style={dataStyle}>
                data
            </div>
            <button onClick={() => dataHandler(colorToggeler)}>Change Border Color</button>
        </>
    )
}