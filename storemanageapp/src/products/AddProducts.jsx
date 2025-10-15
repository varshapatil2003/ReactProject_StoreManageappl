import axios from 'axios';
import React from 'react'
import {useForm} from 'react-hook-form'

function AddProducts() {
 const {register , handleSubmit , reset , setValue, formState:{errors}} = useForm();


 function saveData(data){
  
  console.log(data);
  axios.post("http://localhost:8080/products",data).then(res=>{
    console.log(res.status);
    if(res.status==201){
      alert("Product Added ....");
    
      reset();
      
    }
    
  }
).catch(err=>console.log(err));

 }
  return (
  <div className='bg-warning-subtle py-5'>
    <div className='container mt-3' style={{maxWidth:"500px"}}>
      <div className='card'>
        <div className='card-header bg-warning'>
           <h1 className='mb-8'>Product Details</h1>
        </div>
        <div className='card-body'>
          <form  onSubmit={handleSubmit(saveData)}>
            {/* <div className='mb-3'>
              <label>productId</label>
              <input type='text' className='form-control' placeholder='Enter Product Id'></input>
          </div> */}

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
              <input type='checkbox' className='form-check-input' {...register("isAvailable")} ></input >
          </div>

          <button className='btn btn-success w-100' >SAVE PRODUCT</button>
          </form>
        </div>
      </div>
    </div>
  </div>
  
   
       
    
  )
}

export default AddProducts