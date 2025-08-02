import React, { useState } from 'react'
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';

import "./Signup.css"
import { Navigate, useNavigate } from 'react-router';
import axios from 'axios';
function Signup() {
const navigate = useNavigate();
const [userRegister,setuserRegister] = useState(
  {
  username : "",
  password : "",
  email :"",
  }
);

const handleInput = (e) =>
{
let name = e.target.name;
console.log(name);

let value = e.target.value;
console.log(value);

setuserRegister({...userRegister,[name] : value});
};

const handleSubmit = async (e) => 
{
e.preventDefault();
console.log(userRegister);
try{
let response  = await axios({
method : "POST",
url : "http://localhost:3001/register",
data : JSON.stringify(userRegister),
headers : {
"Content-Type" : "application/json",
},
});




console.log(response);


console.log(response.data);
if(response.data === 'Already registered')
{
alert("Email is already Registered")
navigate("/login")
}
else{
navigate("/login")
}


}catch(err)
{
console.log("register",err);
}
setuserRegister({
username : "",
  password : "",
  email :"",
})


}


  return (
    <div className='LoginForm'>
<h1>Create Your Account</h1>
<form onSubmit={handleSubmit} >
<hr />
<br />
<div className='mt-3'>
<Form.Label>User Name:</Form.Label>
<Form.Control name='username' type="text" value={userRegister.username} onChange={handleInput} placeholder="Username" required />   
</div>
<div className='mt-3'>
<Form.Label>Email address :</Form.Label>
<Form.Control name='email' type="email" value={userRegister.email} onChange={handleInput}  placeholder="name@example.com" required />   
</div>
<div className='mt-4'>
<Form.Label>Password :</Form.Label>
<Form.Control name='password' type="password" value={userRegister.password} onChange={handleInput}  placeholder="password here"  required/>
</div>
<Button className='mt-4' variant="danger" type='submit'>Register Here </Button>

</form>
    </div>
  )
}

export default Signup
