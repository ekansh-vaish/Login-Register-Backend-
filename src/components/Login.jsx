import React, {  useState } from 'react'
import "./Login.css"
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { Navigate, useNavigate } from 'react-router';
import axios from 'axios';
const Login = () => {
const navigate = useNavigate();
let [userLogin,setuserLogin] = useState({
email : "",
password : "",
})

function handleSubmit(e) {
let value = e.target.value;
console.log(value);

let name = e.target.name;
console.log(name);
setuserLogin({...userLogin,[name]: value})

}

const SubmitLogin = async (e) => 
{
e.preventDefault();
try{
const response = await axios(
{
method :"POST",
headers : {
"Content-Type" : "application/json",
},
url : "http://localhost:3001/login",
data : JSON.stringify(userLogin),
}
)

console.log(response);
console.log(response.data);
if(response.data === 'Success')
{
navigate("/logout")
}
else{
alert("Wrong Password or Not Registered")
}

}
catch(err)
{
console.log("Login error",err);
}
setuserLogin({
email : "",
password : "",
})
}

return (
<div className='LoginForm'>
<h1>Login</h1>
<form onSubmit={SubmitLogin} >
<hr />
<br />
<div className='mt-3'>
<Form.Label>Email address :</Form.Label>
<Form.Control name='email' type="email" placeholder="name@example.com" value={userLogin.username} onChange={handleSubmit} required />   
</div>
<div className='mt-4'>
<Form.Label>Password :</Form.Label>
<Form.Control name='password' type="password" placeholder="password" value={userLogin.password} onChange={handleSubmit} required/>
</div>
<p className='mt-2'>Is not logged in?  <Button variant="danger" onClick={() => navigate('/register')}>Register Here </Button></p>
<Button variant="success" type='submit'>Login </Button>
</form>
</div>
)
}

export default Login
