// Old Method
import { forwardRef } from "react";

function OldMethod({btnRef}){
    function btnHnadler(){
        btnRef.current.style.borderColor = "red";
    }
    return (
        <button ref={btnRef} onClick={btnHnadler}>Click me</button>
    );
} 

export default forwardRef(OldMethod);





// function NewMethod({btnRef}){
//     function btnHnadler(){
//         btnRef.current.style.borderColor = "red";
//     }
//     return (
//         <button ref={btnRef} onClick={btnHnadler}>Click me</button>
//     );
// } 

// export default NewMethod;