import { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar7 from '../components/Navbar7';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';


function UpdateUser() {
    const { id } = useParams();
    const [fullName, setFullName] = useState('');
    const [age, setAge] = useState('');
    const [email, setEmail] = useState('');
    const [address, setAddress] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        axios.get('http://localhost:3001/getUser/'+id)
        .then(result => {
            setFullName(result.data.fullName)
            setAge(result.data.age)
            setEmail(result.data.email)
            setAddress(result.data.address)
        })
        .catch(err => console.log(err))
    }, [])

    const Update = (e) => {
        e.preventDefault();
        axios.put('http://localhost:3001/updateUser/'+id, {fullName, age, email, address})
        .then(res => {
            console.log(res)
            navigate('/adminDashboard')
        })
        .catch(err => console.log(err));
    }
    
    return (
        <div className='d-flex vh-100 bg-primary justify-content-center align-items-center'>
            <div className='w-50 bg-white rounded p-4'>
                <form onSubmit={Update}>
                    <h2 className='text-center mb-4 text-primary'>Update User</h2>
                    <div className='mb-3'>
                        <label htmlFor='fullName' className='form-label'><b>FULL NAME</b></label>
                        <input 
                            type='text' 
                            className='form-control' 
                            placeholder='Enter Full Name'
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                        />
                    </div>
                    <div className='mb-3'>
                        <label htmlFor='age' className='form-label'><b>AGE</b></label>
                        <input 
                            type='number' 
                            className='form-control' 
                            placeholder='Enter Age' 
                            value={age}
                            onChange={(e) => setAge(e.target.value)}
                        />
                    </div>
                    <div className='mb-3'>
                        <label htmlFor='email' className='form-label'><b>EMAIL</b></label>
                        <input 
                            type='email' 
                            className='form-control' 
                            placeholder='Enter Email'
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div className='mb-3'>
                        <label htmlFor='address' className='form-label'><b>ADDRESS</b></label>
                        <input 
                            type='text' 
                            className='form-control' 
                            placeholder='Enter Address'
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                        />
                    </div>
                    <div>
                        <button className='btn btn-primary w-100'>SUBMIT</button>
                    </div>
                </form>
            </div>            
        </div>
    )
};

export default UpdateUser;