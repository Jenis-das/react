import { useState, useEffect, useOptimistic, startTransition } from "react";

export default function UseOptimisticHook() {
    const [productName, setProductName] = useState("")
    const [productDetails, setProductDetails] = useState("")
    const [viewProduct, setViewProduct] = useState([])

    const [optimisticProducts, addOptimisticProduct] = useOptimistic(
        viewProduct,
        (currentProducts, newProduct) => [...currentProducts, newProduct]
    )

    async function viewProductList() {
        const data = await fetch("http://localhost:5000/product")
            .then(res => res.json())
        setViewProduct(data.product)
    }

    async function addProduct(name, details) {
        const tempProduct = {
            id: Date.now(),
            productName: name,
            productDetails: details
        }

        startTransition(async () => {       // 👈 wrap everything in startTransition
            addOptimisticProduct(tempProduct)

            const response = await fetch("http://localhost:5000/product", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    "productName": name,
                    "productDetails": details
                })
            }).then(res => res.json())

            if (response.status === "success") {
                viewProductList()
            }
        })
    }

    useEffect(() => {
        viewProductList()
    }, [])


    async function clearData(){
        await fetch("http://localhost:5000/clear-data")
        viewProductList()
    }

    return (
        <div>
            <h1>Add Product</h1>
            <input
                type="text"
                placeholder="Enter product name"
                onChange={(e) => setProductName(e.target.value)}
            />
            <input
                type="text"
                placeholder="Enter product details"
                onChange={(e) => setProductDetails(e.target.value)}
            />
            <button onClick={() => addProduct(productName, productDetails)}>
                Submit
            </button>

            <button onClick={clearData}>Clear</button>

            {optimisticProducts.map((product) => (
                <div key={product.id} style={{ padding: "10px 5px" }}>
                    <h4>Product Name: {product.productName}</h4>
                    <h4>Product Details: {product.productDetails}</h4>
                </div>
            ))}
        </div>
    );
}