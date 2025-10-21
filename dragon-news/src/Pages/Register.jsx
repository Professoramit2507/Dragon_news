import React, { use } from 'react';
import { Link,  useNavigate } from 'react-router';
import { AuthContext } from '../Components/Provider/AuthProvider';

const Register = () => {
    const {createUser,setUser,upPro} = use(AuthContext)
   // const location = useLocation()
    //console.log(location)
    const navigate = useNavigate()
    const handleRegister = (e) => {
        e.preventDefault()
        //console.log('Register btn clicked!')
        const name = e.target.name.value
        const photo = e.target.photo.value
        const email = e.target.email.value
        const password = e.target.password.value
        //console.log({name,photo,email,password})
        createUser(email,password)
        .then((result) => {
            //console.log(result.user)
            upPro({ displayName: name, photoURL: photo})
            .then(()=>{

              setUser({...result.user,displayName: name, photoURL: photo})
            })
            .catch((error)=> {
              console.log(error)
              setUser(result.user)
            })
            navigate('/auth/login')
        })
        .catch((error)=> {
           alert(error.message)
        })
    }
    return (
       <div className="flex justify-center items-center min-h-screen  rounded-2xl">
      
          <div className="card bg-base-100 w-full py-5 max-w-sm shrink-0 shadow-2xl">
            <form onSubmit={handleRegister} className="card-body">
                <h1 className="text-2xl font-bold">Register Your Account</h1>
              <fieldset className="fieldset">
                {/* name */}
                <label  className="label font-bold text-xl">Name</label>
                <input name='name' type="text" className="input" placeholder="Your name"required />
                    {/* photo */}
                <label  className="label font-bold text-xl">Photo URL</label>
                <input name='photo' type="text" className="input" placeholder="Photo URL"required />
                    {/* email */}
                <label  className="label font-bold text-xl">Email</label>
                <input name='email' type="email" className="input" placeholder="Email" required/>
                    {/* pasword */}
                <label  className="label font-bold text-xl">Password</label>
                <input
                    name='password'
                  type="password"
                  className="input"
                  placeholder="Password"
                required
                />
                
                <button type='submit' className="btn btn-neutral mt-4">Register</button>
              </fieldset>
              <p>Already Have An Account ? 
                <Link to='/auth/login'>
                    <span className="text-red-500">Login</span>
                </Link>
              </p>
            </form>
          </div>
    </div>
    );
};

export default Register;