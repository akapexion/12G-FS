import axios from 'axios';
import React from 'react'
import { useState } from 'react'

const AddProduct = () => {

    const [productName, setProductName] = useState("");

    const handleSubmission = async(e) => {
        e.preventDefault();
        try{
            const response = await axios.post("http://localhost:3000/addproduct", {
                productName
            });
            console.log(response.data.message);

            setProductName("");
        }
        catch(err){
            console.log("Error Adding Data", err);
        }
    }
  return (
    <>
        <form onSubmit={handleSubmission}>
            <input type="text" placeholder='Product Name' className='border border-gray-300 p-3' value={productName} onChange={(e) => setProductName(e.target.value)} />

            <button className='bg-black text-white p-3'>Submit</button>
        </form>
    </>
  )
}

export default AddProduct
