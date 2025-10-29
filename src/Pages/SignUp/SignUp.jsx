import React, { useContext } from "react";
import { Helmet } from "react-helmet-async";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../providers/AuthProvider";
import Swal from "sweetalert2";

const SignUp = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const { createUser, updateUserProfile } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const onSubmit = (data) => {
    console.log(data);
    createUser(data.email, data.password).then((result) => {
      const loggedUser = result.user;
      console.log(loggedUser);
      updateUserProfile(data.name, data.photoUrl)
        .then(() => {
          console.log("user profile info updated");
          reset();
          Swal.fire({
            title: "User Updated",
            icon: "success",
          });
          navigate("/");
        })
        .catch((error) => console.log(error));
    });
  };

  return (
    <>
      <Helmet>
        <title>Bambino | signUp</title>
      </Helmet>
      <div className="hero bg-base-200 min-h-screen">
        <div className="hero-content flex-col lg:flex-row-reverse">
          <div className="text-center lg:text-left">
            <h1 className="text-5xl font-bold">Sign Up now!</h1>
            <p className="py-6">
              Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda
              excepturi exercitationem quasi. In deleniti eaque aut repudiandae
              et a id nisi.
            </p>
          </div>
          <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
            <div className="card-body">
              <form onSubmit={handleSubmit(onSubmit)} className="fieldset">
                <label className="label">Name</label>
                <input
                  {...register("name", { required: true })}
                  name="name"
                  type="name"
                  className="input"
                  placeholder="name"
                />
                {errors.name && (
                  <span className="text-red-500">Name is required</span>
                )}
                <label className="label">Photo</label>
                <input
                  {...register("photo", { required: true })}
                  name="photo"
                  type="text"
                  className="input"
                  placeholder="photoUrl"
                />
                {errors.photo && (
                  <span className="text-red-500">Photo is required</span>
                )}
                <label className="label">Email</label>
                <input
                  {...register("email", {
                    required: true,
                    minLength: 5,
                    maxLength: 99,
                  })}
                  name="email"
                  type="email"
                  className="input"
                  placeholder="Email"
                />
                {errors.email && (
                  <span className="text-red-500">Email is required</span>
                )}
                <label className="label">Password</label>
                <input
                  {...register("password", {
                    required: true,
                    maxLength: 20,
                    minLength: 6,
                    pattern: /(?=.*[A-Z])(?=.*[!@#$&*])(?=.*[0-9])(?=.*[a-z])/,
                  })}
                  name="password"
                  type="password"
                  className="input"
                  placeholder="Password"
                />
                {errors.password?.type === "required" && (
                  <p className="text-red-500">Password is required</p>
                )}
                {errors.password?.type === "minLength" && (
                  <p className="text-red-500">Password must be 6 character</p>
                )}
                {errors.password?.type === "maxLength" && (
                  <p className="text-red-500">Password must be 6 character</p>
                )}
                {errors.password?.type === "pattern" && (
                  <p className="text-red-500">
                    pass must be one uppercase one lower case one number and one
                    special character
                  </p>
                )}

                <div>
                  <a className="link link-hover">Forgot password?</a>
                </div>
                <button className="btn btn-neutral mt-4">SignUp</button>
              </form>
              <p>
                <small>Already have and account?</small>
                <Link to={"/login"}> login</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignUp;
