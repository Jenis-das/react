import { useState } from "react";

export default function UpdateObject(){
    const userData = {
        name: "Jenis",
        address: {
            area : "Tamil Nadu",
            city : "Chennai"
        }
    }
    const [user, setUser] = useState(userData)


    function dataUpdater(event){
        // we directly update the object but we cannot show the render of the object directly to do this we need to change the reference
        // eg of not working code
        // user.name = event.target.value;
        // console.log(user)
        // setUser(user)

        user.name = event.target.value;
        // now We are going to copy the data and use it
        setUser({...user })
    }


    function cityUpdater(event){
        user.address.area = event.target.value;
        console.log(user.address)
        setUser({...user, address: {...user.address, area: user.address.area}})
    }
    return (
        <>
            <input type="text" onChange={dataUpdater} placeholder="update username"/>
            <input type="text" onChange={cityUpdater} placeholder="update Address"/>

            <h1>Showing data</h1>
            <h2>user is { user.name}</h2>
            <h2>user Address is { user.address.area}</h2>
            
        </>
    );
}