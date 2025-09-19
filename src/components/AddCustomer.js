import React, {useState} from 'react';
import CustomerService from '../services/CustomerService';
import {toast} from 'react-toastify';

function AddCustomer() {
    const[form,setform]=useState({
        name:'',
        email:'',
        phone:''
    });

    const handleChange=(e)=>{
        setform({
            ...form,
            [e.target.name]:e.target.value
        });
    };
    const handleSubmit=(e)=>{
        e.preventDefault();

        if(!form.name.trim() || !form.email.trim() || !form.phone.trim()){
            toast.error("Please fill in all fields");
            return;
        }

        const emailRegex=/\S+@\S+\.\S+/;
        if(!emailRegex.test(form.email)){
            toast.error("Please enter a valid email address");
            return;
        }
        CustomerService.addCustomer(form)
        .then((response)=>{
            toast.success("Customer added successfully");
            setform({
                name:'',
                email:'',
                phone:''
            });
        })
        .catch((error)=>{
            toast.error("Failed to add customer");
            console.error("There was an error!",error);
        });
    };
    return (
        <div className="card shadow p-4">
            <h3 className="mb-4 text-primary">Add New Customer</h3>
            <form onSubmit={handleSubmit} noValidate>
                <div className="form-floating mb-3">
                    <input 
                        type="text"
                        className="form-control"
                        id="name"
                        name="name"
                        placeholder="Full Name"
                        value={form.name}
                        onChange={handleChange}
                        required/>
                    <label htmlFor="name">Full Name</label>
                </div>
                <div className="form-floating mb-3">
                    <input 
                        type="email"
                        className="form-control"
                        id="email"
                        name="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={handleChange}
                        required/>
                    <label htmlFor="email">Email</label>
                </div>
                <div className="form-floating mb-3">
                    <input 
                        type="tel"
                        className="form-control"
                        id="phone"
                        name="phone"
                        placeholder="Phone"
                        value={form.phone}
                        onChange={handleChange}
                        required/>
                    <label htmlFor="phone">Phone</label>
                </div>
                <button type="submit" className="btn btn-primary">Add Customer</button>
            </form>
        </div>
    )
}

export default AddCustomer;