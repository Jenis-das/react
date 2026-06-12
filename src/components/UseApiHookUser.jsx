
import { use } from "react"

export default function UseApiHookUser({data}){
    const userData = use(data).products
    console.log(userData[0])
    return (
        <div>
            {
                userData.map((product)=> {
                    return <h3 key={product.id}>{product.title} - {product.price}</h3>
                })            
            }
        </div>
    )
}