import React, { use } from "react";
import { Link } from "react-router";
import { AuthContext } from "../Components/Provider/AuthProvider";

const Login = () => {
    const {login} = use(AuthContext) 
     const handleLogin = (e) => {
        e.preventDefault()
        console.log('Login btn clicked!')
        const email = e.target.email.value
        const password = e.target.password.value
        console.log({email,password})
        login(email,password)
        .then(res => {
            console.log(res.user)
        })
        .catch(error=> {
            console.log(error)
        })
    }

  return (
    <div className="flex justify-center items-center min-h-screen  rounded-2xl">
      
          <div className="card bg-base-100 w-full py-5 max-w-sm shrink-0 shadow-2xl">
            <form onSubmit={handleLogin} className="card-body">
                <h1 className="text-2xl font-bold text-center">Login your account</h1>
              <fieldset className="fieldset">

                <label className="label font-bold text-xl">Email</label>
                <input name="email" type="email" className="input" placeholder="Email" />

                <label className="label font-bold text-xl">Password</label>
                <input name="password"
                  type="password"
                  className="input"
                  placeholder="Password"
                />
                <div>
                  <a className="link link-hover">Forgot password?</a>
                </div>
                <button type='submit' className="btn btn-neutral mt-4">Login</button>
              </fieldset>
              <p>Dont’t Have An Account ? 
                <Link to='/auth/register'>
                    <span className="text-red-500">Register</span>
                </Link>
              </p>
            </form>
          </div>
    </div>
  );
};

export default Login;
