"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [products, setProducts] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [search, setSearch] = useState("");

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState("");

  useEffect(() => {
    const loggedIn = localStorage.getItem("loggedIn");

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
      alert("Enter Product Name and Price");
      return;
    }

    await fetch("/api/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        price,
      }),
    });

    setName("");
    setPrice("");

    loadProducts();
  };

  const deleteProduct = async (id: number) => {
    await fetch("/api/products", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id,
      }),
    });

    loadProducts();
  };

  const updateProduct = async () => {
    await fetch("/api/products", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: editingId,
        name: editName,
        price: editPrice,
      }),
    });

    setEditingId(null);
    setEditName("");
    setEditPrice("");

    loadProducts();
  };

  const logout = () => {
    localStorage.removeItem("loggedIn");
    window.location.href = "/login";
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      <div className="border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">
          <h1 className="text-3xl font-bold">
            🚀 MIKROTEK Admin Dashboard
          </h1>

          <button
            onClick={logout}
            className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-8">

        <div className="grid md:grid-cols-3 gap-6 mb-8">

          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
            <p className="text-slate-400">Total Products</p>
            <h2 className="text-4xl font-bold mt-2">
              {products.length}
            </h2>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
            <p className="text-slate-400">Database</p>
            <h2 className="text-4xl font-bold mt-2 text-blue-400">
              MySQL
            </h2>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
            <p className="text-slate-400">System Status</p>
            <h2 className="text-4xl font-bold mt-2 text-green-400">
              Online
            </h2>
          </div>

        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8">

          <h2 className="text-2xl font-bold mb-4">
            Add Product
          </h2>

          <div className="grid md:grid-cols-3 gap-4">

            <input
              type="text"
              placeholder="Product Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-slate-800 border border-slate-700 rounded-lg p-3"
            />

            <input
              type="text"
              placeholder="Price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="bg-slate-800 border border-slate-700 rounded-lg p-3"
            />

            <button
              onClick={addProduct}
              className="bg-blue-600 hover:bg-blue-700 rounded-lg p-3 font-semibold"
            >
              Add Product
            </button>

          </div>

        </div>

        {editingId && (

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8">

            <h2 className="text-2xl font-bold mb-4">
              Edit Product
            </h2>

            <div className="grid md:grid-cols-3 gap-4">

              <input
                value={editName}
                onChange={(e) =>
                  setEditName(e.target.value)
                }
                className="bg-slate-800 border border-slate-700 rounded-lg p-3"
              />

              <input
                value={editPrice}
                onChange={(e) =>
                  setEditPrice(e.target.value)
                }
                className="bg-slate-800 border border-slate-700 rounded-lg p-3"
              />

              <button
                onClick={updateProduct}
                className="bg-green-600 hover:bg-green-700 rounded-lg p-3"
              >
                Save Changes
              </button>

            </div>

          </div>

        )}

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

          <div className="flex justify-between items-center mb-6">

            <h2 className="text-2xl font-bold">
              Products
            </h2>

            <input
              type="text"
              placeholder="Search Product..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className="bg-slate-800 border border-slate-700 rounded-lg p-3"
            />

          </div>

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left p-4">ID</th>
                  <th className="text-left p-4">Product</th>
                  <th className="text-left p-4">Price</th>
                  <th className="text-left p-4">Actions</th>
                </tr>
              </thead>

              <tbody>

                {filteredProducts.map((product) => (

                  <tr
                    key={product.id}
                    className="border-b border-slate-800"
                  >

                    <td className="p-4">
                      {product.id}
                    </td>

                    <td className="p-4">
                      {product.name}
                    </td>

                    <td className="p-4">
                      ₹ {product.price}
                    </td>

                    <td className="p-4">

                      <div className="flex gap-2">

                        <button
                          onClick={() => {
                            setEditingId(product.id);
                            setEditName(product.name);
                            setEditPrice(product.price);
                          }}
                          className="bg-yellow-600 hover:bg-yellow-700 px-4 py-2 rounded-lg"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() =>
                            deleteProduct(product.id)
                          }
                          className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
                        >
                          Delete
                        </button>

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
}