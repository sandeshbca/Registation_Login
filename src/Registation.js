import React, { useState } from 'react'
import Swal from 'sweetalert2'
 

export default function Registation() {


   const [form, setForm] = useState(" ");

   const handleChange = (e)=>{
    setForm({...form, [e.target.name]:e.target.value});
   };
  
    function registation(e) {
      e.preventDefault();
      //  console.log( firstName:firstName,
      //          lastName:lastName,
      //          email:email,
      //          password:password);
      let data= {
               firstName:form.firstName,
               lastName:form.lastName,
               email:form.email,
               password:form.password

      }
  
      fetch("http://localhost:3000/api/register",
       {
        method:'POST',
        headers:{
          'accept': 'application/json',
          'Content-Type':'application/json'
        },
        body:JSON.stringify(data)
       }
      ).then((d)=>{console.log(d.status)
        if(d.status === 200){
           Swal.fire("Registation success", d.msg, "success" )
        }else{
          Swal.fire("Email Already Exists",d.msg, "error")
        }
      }).catch().finally();
  
      
    }  

  return (
    <div>
      
      <div className='container'>
     
      <form className='login'> 
            <h2>SignUp</h2>
            <label>FirstName</label>
            <input type='text' placeholder='Enter the first name..' name='firstName' value={form.firstName} required onChange={handleChange}></input><br></br>
            <label>LastName</label>
            <input type='text' placeholder='Enter the last name..' name='lastName' value={form.lastName} required onChange={handleChange}></input><br></br>
            <label>Email</label> 
            <input type='email' placeholder='Enter the email...' name='email' value={form.email} required onChange={handleChange}/><br></br>
            <label>Password</label>
            <input type='password' placeholder='Enter the password...' name='password' value={form.password} required onChange={handleChange}/><br></br>
            <button type='submit' onClick={registation}> SignUp </button>
      </form>
    </div>
    </div>
  )
}
