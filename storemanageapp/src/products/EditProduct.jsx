import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useParams } from 'react-router-dom';


function EditProduct() {

  const {id} = useParams();
  const {register , handleSubmit , setValue} = useForm();
  const navigate = useNavigate();

  const findByProductId = ()=>{
    axios.get(`http://localhost:8080/products/${id}`).then(res=>{
      if(res.status==200){
        console.log(res.data);
        for(let p in res.data){
          setValue(p , res.data[p]);
        }
        
      }
    }).catch(err=>console.log(err));
    
  }
  useEffect(findByProductId , [])

  function updateProduct(data){
    axios.put(`http://localhost:8080/products/${data.id}` , data).then(res=>{
      if(res.status==200){
        alert("Product Updated..");
        navigate('/viewproduct');
      }
    }).catch(err=>console.log(err));
    
  }
    return (
      <div className='bg-warning-subtle py-5'>
    <div className='container mt-3' style={{maxWidth:"500px"}}>
      <div className='card'>
        <div className='card-header bg-warning'>
           <h1 className='mb-8'> Edit Product Details</h1>
        </div>
        <div className='card-body'>
          <form  onSubmit={handleSubmit(updateProduct)}>
             <div className='mb-3'>
            
              <input type='text' className='form-control' placeholder='Enter Product Id'></input>
          </div> 

           <div className='mb-3'>
              <label>productName</label>
              <input type='text' className='form-control' placeholder='Enter Product Name'{...register("productName")}></input>
          </div>

           <div className='mb-3'>
              <label>price</label>
              <input type='text' className='form-control' placeholder='Enter Price'{...register("price")}></input>
          </div>

           <div className='mb-3'>
              <label>category</label>
              <input type='text' className='form-control' placeholder='Enter Category'{...register("category")}></input>
          </div>

           <div className='form-check mb-3'>
              <label>isAvailable</label>
              <input type='checkbox' className='form-check-input'{...register("isAvailable")} ></input >
          </div>

          <button className='btn btn-success w-100' >Update PRODUCT</button>
          </form>
        </div>
      </div>
    </div>
  </div>
    )
  
}

export default EditProduct