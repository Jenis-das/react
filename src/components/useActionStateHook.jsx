import { useActionState } from "react";

export default function UseActionStateHook(){
    async function handleForm(prevData, formData){
        const name = formData.get('username');
        const password = formData.get('password');
        console.log(name, password)

        await new Promise(res=> setTimeout(res, 2000));
        if (name && password){
            return {"success" : "Application Submitted"}
        }else{
            return {"error" : "Please enter the form properly"}
        }

    }
    const [data, action, pending] = useActionState(handleForm,undefined);

    
    return (
        <>
        <form action={action} >
            <input type="text"  placeholder="username" name="username"/>
            <input type="text"  placeholder="password" name="password" />
            <button type="submit" disabled = {pending}>Submit</button>
        </form>

        <h3>  {data?.success || data?.error} </h3>

        </>
    );
}


