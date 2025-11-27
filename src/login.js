import React, { useState } from 'react'
// import axios from 'axios';
import Swal from 'sweetalert2'
 
 

export default function Login() {

     const [form , setForm] = useState(" ")
    //  const [password , setpassword] = useState(" ")

    // function Login() {
      
    //     console.log(login)
    //     document.getElementById('save').innerHTML+=login
        

    // }
      
    const handleChange = (e)=>{
      setForm({...form, [e.target.name]:e.target.value});
    };

     let data= {

               email:form.email,
               password:form.password
       
      }
  
   let handleSubmit =  (e) =>{
      e.preventDefault();

    
      console.log(data)
      fetch("http://localhost:3000/api/login",{
       method: "POST",
       headers:{
        
        "content-Type":"application/json"
       },body:JSON.stringify(data)
      }).then((d)=>{console.log(d.status)
        if(d.status === 200){
                 Swal.fire("login Success", d.msg, "success" )
              }else{
                 Swal.fire("wrong email or password", d.msg, "error")
              }
    }).catch(e=> Swal.fire("error", "Something went wrong", "error")).finally();
      // const data = await res.json();
      // console.log(data);
    

    // const ress = await axios.post("http://localhost:3000/login",form);
    // console.log(ress.data)
    }
 

  return (
    <div className='main'> 
    <div className='container'>
     
      <form className='login'  > 
          <h2>LogIn</h2>
      <label>Email</label>
      <input type='email' placeholder='Enter the email...' name='email' value={form.email}  onChange={handleChange} required/><br></br>
      <label>Password</label>
      <input type='password' placeholder='Enter the password...' name='password' value={form.password}  onChange={handleChange}  required/><br></br>
      <button type='submit' onClick={handleSubmit}> LogIn </button>
      </form>
    </div>
 
    </div>
    
  )
}
