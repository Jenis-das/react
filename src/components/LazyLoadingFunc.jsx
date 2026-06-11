import { lazy, useState, Suspense } from "react";
// dont import like this 
// import LazyComponent from "./LazyComponent";


// instead 
const LazyComponent = lazy(()=> import('./LazyComponent')) 

export default function LazyLoadingFunc(){
    const [loadComponent, setLoadComponent] = useState(false)

    return (
        <div>
            <h1>Hi This Is Lazy Loading example Click the button below to load the component</h1>
            <button onClick={() => setLoadComponent(true)}>Click To Load</button>

            {
                loadComponent ? <Suspense fallback = {<span>Loading...</span>}><LazyComponent/></Suspense> : null
            }


        </div>
    );

}