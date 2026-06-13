import { useId } from "react";

function UserForm(){
    const data_id = useId();

    return (
        <>
            <form action="">
                <label htmlFor={data_id + "username"}>username</label>
                <input type="text" id={data_id + "username"}/>
                
                <label htmlFor={data_id + "password"}>password</label>
                <input type="text" id={data_id + "password"}/>

                <button type="submit">Submit</button>
            </form>

        </>
    );
}


export default function UseIDHook(){
    // use Id produces unique id for each components

    return (
        <>
            <UserForm></UserForm>
            <UserForm></UserForm>
            <UserForm></UserForm>
        
        </>
    );
}