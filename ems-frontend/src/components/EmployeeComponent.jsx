import React, { useState , useEffect} from 'react'
import {useNavigate, useParams} from 'react-router-dom';
import { createEmployee } from '../services/EmployeeService.js';
import { getEmployee } from '../services/EmployeeService.js';
import { updateEmployee } from '../services/EmployeeService.js';

const EmployeeComponent = () => {
 const [firstName, setFirstName]=useState('')
 const [lastName, setLastName]=useState('')
 const [email, setEmail]=useState('')
 const navigate = useNavigate();
 const {id} = useParams();
 const[errors, setErrors]=useState({
        firstName: '',
        lastName: '',
        email: ''
 });
 useEffect(() => {
    if(id)
    {
        getEmployee(id).then(response => {
            setFirstName(response.data.firstName);
            setLastName(response.data.lastName);
            setEmail(response.data.email);
        }).catch(error => {
            console.error('Error fetching employee:', error);
        })
    }
  }, [])
 function saveorUpdateEmployee(e) {
  e.preventDefault();
  // Logic to save or update employee
  if(validateForm())
  {
    const employee = {firstName, lastName, email};
    console.log(employee);
    if(id)
    {
        updateEmployee(id, employee).then(response => {
            console.log(response.data);
            navigate('/employees');
        }).catch(error => {
            console.error('Error updating employee:', error);
        })
    }
    else
    {
        createEmployee(employee).then(response => {
            console.log(response.data);
            navigate('/employees');
        }).catch(error => {
            console.error('Error creating employee:', error);
        })
    }
  }
}
function validateForm() {
  let valid = true;
    const errorsCopy = { ...errors };
    if(firstName.trim())
    {
        errorsCopy.firstName = '';
    }else
    {
        errorsCopy.firstName = 'First Name is required';
        valid = false;
    }
    if(lastName.trim())
    {
        errorsCopy.lastName = '';
    }else
    {
        errorsCopy.lastName = 'Last Name is required';
        valid = false;
    }
    if(email.trim())
    {
        errorsCopy.email = '';
    }else
    {
        errorsCopy.email = 'Email is required';
        valid = false;
    }
    setErrors(errorsCopy);
    return valid;
}
   function pageTitle()
    {
        if(id)
            return <h2 className='text-center'>Update Employee</h2>
        else
            return <h2 className='text-center'>Add Employee</h2>
    }
  return (
    <div className='container'>
        <br/> <br/> <br/>
      <div className='row'>
        <div className='card col-md-6 offset-md-3 offset-md-3'>
                {pageTitle()}
           <h2 className='text-center'>Add Employee</h2>
               <div className='card-body'>
                <form onSubmit={saveorUpdateEmployee}>
                    <div className="form-group mb-2">
                    <label>First Name:</label>
                    <input
                        type="text"
                        name="firstName"
                        placeholder="Enter Employee First Name"
                        className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                    />
                    {errors.firstName && <div className="invalid-feedback">{errors.firstName}</div>}
                    </div>
                    <div className="form-group mb-2">
                    <label>Last Name:</label>
                    <input
                        type="text"
                        name="lastName"
                        placeholder="Enter Employee Last Name"
                        className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                    />
                    {errors.lastName && <div className="invalid-feedback">{errors.lastName}</div>}
                    </div>
                    <div className="form-group mb-2">
                    <label>Email:</label>
                    <input
                        type="email"
                        name="email"
                        placeholder="Enter Employee Email"
                        className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                    </div>
                        <button type="submit" className="btn btn-primary" onClick={saveorUpdateEmployee}>Submit</button>
                </form>
            </div>
       </div>
    </div>
  </div>
  )
}
export default EmployeeComponent