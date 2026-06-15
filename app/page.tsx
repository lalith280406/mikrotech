"use client";

import { useEffect, useState } from "react";

export default function Home() {

  const [products, setProducts] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {

    const loggedIn =
      localStorage.getItem("loggedIn");

    if (!loggedIn) {

      window.location.href = "/login";

      return;

    }

    loadProducts();

  }, []);

  const loadProducts = async () => {

    const res = await fetch("/api/products");

    const data = await res.json();

    setProducts(data);

  };

  const addProduct = async () => {

    if (!name || !price) {

      alert("Please enter name and price");

      return;

    }

    await fetch("/api/products", {
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify({
        name,
        price
      })
    });

    setName("");
    setPrice("");

    loadProducts();

  };

  const deleteProduct = async (id:number) => {

    await fetch("/api/products", {
      method:"DELETE",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify({
        id
      })
    });

    loadProducts();

  };

  const logout = () => {

    localStorage.removeItem(
      "loggedIn"
    );

    window.location.href = "/login";

  };

  return (

    <div
      style={{
        background:"#0f172a",
        minHeight:"100vh",
        color:"white",
        padding:"40px",
        fontFamily:"Arial",
        maxWidth:"900px",
        margin:"auto"
      }}
    >

      <div
        style={{
          display:"flex",
          justifyContent:"space-between",
          alignItems:"center"
        }}
      >

        <h1>🚀 MIKROTEK Dashboard</h1>

        <button
          onClick={logout}
          style={{
            padding:"10px"
          }}
        >
          Logout
        </button>

      </div>

      <hr />

      <h2>Add Product</h2>

      <input
        placeholder="Product Name"
        value={name}
        onChange={(e)=>
          setName(e.target.value)
        }
        style={{
          padding:"10px",
          marginRight:"10px"
        }}
      />

      <input
        placeholder="Price"
        value={price}
        onChange={(e)=>
          setPrice(e.target.value)
        }
        style={{
          padding:"10px"
        }}
      />

      <br />
      <br />

      <button
        onClick={addProduct}
        style={{
          padding:"10px 20px"
        }}
      >
        Add Product
      </button>

      <br />
      <br />

      <input
        placeholder="Search Product"
        value={search}
        onChange={(e)=>
          setSearch(e.target.value)
        }
        style={{
          padding:"10px",
          width:"300px"
        }}
      />

      <br />
      <br />

      <h3>
        Total Products: {products.length}
      </h3>

      <hr />

      {products
        .filter((product)=>
          product.name
            .toLowerCase()
            .includes(
              search.toLowerCase()
            )
        )
        .map((product)=>(

          <div
            key={product.id}
            style={{
              background:"#1e293b",
              padding:"20px",
              marginBottom:"10px",
              borderRadius:"10px"
            }}
          >

            <h3>{product.name}</h3>

            <p>
              ₹ {product.price}
            </p>

            <button
              onClick={()=>
                deleteProduct(product.id)
              }
              style={{
                background:"red",
                color:"white",
                border:"none",
                padding:"10px",
                borderRadius:"6px",
                cursor:"pointer"
              }}
            >
              Delete
            </button>

          </div>

        ))}

    </div>

  );

}