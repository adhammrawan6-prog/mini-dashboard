import React, { useEffect, useState } from 'react'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Table from './Products'

function Dashboard() {

  const [data, SetData] = useState(() => {
  const saved = localStorage.getItem('products')
  return saved ? JSON.parse(saved) : []
})
  const [name, SetName] = useState('')
  const [price, Setprice] = useState('')
  const [category, SetCategory] = useState('')

  const [editId, setEditId] = useState(null)

  const [btn, Setbtn] = useState('add')

  const [search, Setsearch] = useState('')

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('products')

    if (saved) {
      SetData(JSON.parse(saved))
    }
  }, [])

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(data))
  }, [data])

  const handleform = (event) => {
    event.preventDefault()
 if (isNaN(price) || Number(price) <= 0){

      toast.error('please enter real price')
      return
    }
    if (!name || !price || !category){ 
      toast.error('Enter all data')
      return}

    // EDIT
    if (editId !== null) {

      SetData(
        data.map((product) =>
          product.id === editId
            ? {
                ...product,
                name,
                price,
                category,
              }
            : product
        )
      )

      setEditId(null)
      Setbtn('add')

    } else {


      const newProduct = {
        id: Date.now(),
        name,
        price,
        category,
      }
      toast.success('Product added successfully')
      SetData((prev) => [...prev, newProduct])
    }

    SetName('')
    Setprice('')
    SetCategory('')
  }

  const deleteProduct = (id) => {
    SetData(data.filter((p) => p.id !== id))
    toast.success('Product deleted')
  }

  const editProduct = (product) => {
    SetName(product.name)
    Setprice(product.price)
    SetCategory(product.category)

    setEditId(product.id)
    Setbtn('edit')
  }

  const filteredProduct = data.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())  )

  return (
    <div className="dashboard">

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => Setsearch(e.target.value)}
      />

      {/* FORM */}
      <form onSubmit={handleform}>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => SetName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Price"
          value={price}
          onChange={(e) => Setprice(e.target.value)}
        />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => SetCategory(e.target.value)}
        />

        <button type="submit">
          {btn}
        </button>

      </form>

      {/* TABLE */}
      <Table
        data={filteredProduct}
        deleteProduct={deleteProduct}
        editProduct={editProduct}
      />
      <ToastContainer 
        position="top-center"
        autoClose={1000}
        theme="dark"
        
      />
    </div>
  )
}

export default Dashboard