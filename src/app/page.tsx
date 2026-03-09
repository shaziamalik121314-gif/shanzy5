"use client"

import { useState } from "react"

interface Product {
  id: number
  name: string
  price: number
  image: string
}

export default function Page() {

  const [page,setPage] = useState("home")
  const [cart,setCart] = useState<Product[]>([])
  const [email,setEmail] = useState("")
  const [password,setPassword] = useState("")
  const [admin,setAdmin] = useState(false)

  const products:Product[] = [

    {
      id:1,
      name:"Luxury Smart Watch",
      price:300,
      image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30"
    },

    {
      id:2,
      name:"Premium Laptop",
      price:1200,
      image:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
    },

    {
      id:3,
      name:"Smart Phone",
      price:900,
      image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
    },

    {
      id:4,
      name:"Running Shoes",
      price:200,
      image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff"
    },

    {
      id:5,
      name:"Headphones",
      price:150,
      image:"https://images.unsplash.com/photo-1518443895914-6e2b5c7f66c3"
    },

    {
      id:6,
      name:"Ladies Handbag",
      price:180,
      image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3"
    }

  ]

  function addToCart(product:Product){
    setCart([...cart,product])
  }

  function login(){
    if(email==="admin@gmail.com" && password==="1234"){
      setAdmin(true)
    }else{
      alert("Wrong Login")
    }
  }

  return(

  <div className="bg-gray-100 min-h-screen">

{/* NAVBAR */}

<nav className="bg-black text-white flex justify-between p-5">

<h1 className="text-2xl font-bold">My E-Commerce</h1>

<div className="space-x-6">

<button onClick={()=>setPage("home")}>Home</button>

<button onClick={()=>setPage("products")}>Products</button>

<button onClick={()=>setPage("about")}>About</button>

<button onClick={()=>setPage("cart")}>
Cart ({cart.length})
</button>

<button onClick={()=>setPage("admin")}>Admin</button>

</div>

</nav>

{/* HERO */}

{page==="home" && (

<div className="text-center py-20 bg-linear-to-r from-purple-500 to-blue-500 text-white">

<h1 className="text-5xl font-bold mb-6">
Welcome To Our Online Store
</h1>

<p className="max-w-2xl mx-auto text-lg">

We provide the most beautiful products online.
Our store offers electronics, fashion products,
and premium accessories with amazing quality.

</p>

</div>

)}

{/* PRODUCTS */}

{page==="products" && (

<div className="max-w-6xl mx-auto py-16 grid grid-cols-1 md:grid-cols-3 gap-8">

{products.map((p)=>(
<div key={p.id} className="bg-white rounded-xl shadow-lg overflow-hidden">

<img
src={p.image}
className="h-60 w-full object-cover"
/>

<div className="p-5">

<h2 className="text-xl font-bold">{p.name}</h2>

<p className="text-gray-600 mb-3">
High quality premium product for modern lifestyle.
</p>

<p className="font-bold text-lg mb-4">${p.price}</p>

<button
onClick={()=>addToCart(p)}
className="bg-black text-white px-4 py-2 rounded"
>
Add To Cart
</button>

</div>

</div>
))}

</div>

)}

{/* ABOUT */}

{page==="about" && (

<div className="max-w-5xl mx-auto py-20">

<h1 className="text-4xl font-bold mb-6 text-center">
About Our Store
</h1>

<p className="text-gray-700 mb-6 leading-8">

Our ecommerce store was created to provide
beautiful and modern products for customers
around the world. We carefully select every
product to ensure high quality and elegant design.

</p>

<p className="text-gray-700 mb-6 leading-8">

Our mission is to deliver premium products,
excellent customer service, and a smooth
shopping experience. Thousands of customers
trust our store for electronics, fashion items,
and accessories.

</p>

<img
src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d"
className="rounded-xl shadow-lg"
/>

</div>

)}

{/* CART */}

{page==="cart" && (

<div className="max-w-4xl mx-auto py-20">

<h1 className="text-3xl font-bold mb-6">
Your Cart
</h1>

{cart.length===0 && (
<p>No products in cart</p>
)}

{cart.map((item,i)=>(
<div key={i} className="flex justify-between bg-white p-4 mb-4 shadow">

<p>{item.name}</p>

<p>${item.price}</p>

</div>
))}

</div>

)}

{/* ADMIN */}

{page==="admin" && (

<div className="max-w-md mx-auto py-20">

{!admin && (

<div className="bg-white p-6 shadow rounded">

<h1 className="text-2xl font-bold mb-4">
Admin Login
</h1>

<input
placeholder="Email"
className="border w-full p-2 mb-3"
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="Password"
className="border w-full p-2 mb-4"
onChange={(e)=>setPassword(e.target.value)}
/>

<button
onClick={login}
className="bg-black text-white px-4 py-2 w-full"
>
Login
</button>

</div>

)}

{admin && (

<div>

<h1 className="text-3xl font-bold mb-6">
Admin Dashboard
</h1>

<p className="mb-4">
Here admin can manage products and store data.
</p>

<div className="grid grid-cols-2 gap-4">

<img src="https://images.unsplash.com/photo-1522199710521-72d69614c702" />

<img src="https://images.unsplash.com/photo-1557821552-17105176677c" />

</div>

</div>

)}

</div>

)}

</div>

)

}