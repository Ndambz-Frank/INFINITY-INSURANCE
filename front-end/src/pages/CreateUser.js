import { useState} from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar7 from '../components/Navbar7';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function CreateUser() {
    const [fullName, setFullName] = useState('');
    const [age, setAge] = useState('');
    const [email, setEmail] = useState('');
    const [address, setAddress] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const Submit = (e) => {
        e.preventDefault();
        axios.post('http://localhost:3001/createUser', {fullName, age, email, address, password})
        .then(res => {
            console.log(res)
            navigate('/adminDashboard')
        })
        .catch(err => console.log(err));
    }

    return (
        <div className='min-vh-100 bg-primary'>
            {/* Navbar always at the top */}
            <Navbar7 />
            {/* Center the form below the navbar */}
            <div className='container d-flex flex-column justify-content-center align-items-center' style={{ minHeight: '80vh' }}>
                <div className='w-100' style={{ maxWidth: '500px', marginTop: '40px' }}>
                    <div className='bg-white rounded p-4 shadow'>
                        <h2 className='text-center mb-4 text-primary'>Create User</h2>
                        <form onSubmit={Submit}>
                            <div className='mb-3'>
                                <label htmlFor='fullName' className='form-label'><b>FULL NAME</b></label>
                                <input 
                                    type='text' 
                                    className='form-control' 
                                    placeholder='Enter Full Name'
                                    onChange={(e) => setFullName(e.target.value)} 
                                />
                            </div>
                            <div className='mb-3'>
                                <label htmlFor='age' className='form-label'><b>AGE</b></label>
                                <input 
                                    type='number' 
                                    className='form-control' 
                                    placeholder='Enter Age'
                                    onChange={(e) => setAge(e.target.value)} 
                                />
                            </div>
                            <div className='mb-3'>
                                <label htmlFor='email' className='form-label'><b>EMAIL</b></label>
                                <input 
                                    type='email' 
                                    className='form-control' 
                                    placeholder='Enter Email' 
                                    onChange={(e) => setEmail(e.target.value)} 
                                />
                            </div>
                            <div className='mb-3'>
                                <label htmlFor='address' className='form-label'><b>ADDRESS</b></label>
                                <input 
                                    type='text' 
                                    className='form-control' 
                                    placeholder='Enter Address' 
                                    onChange={(e) => setAddress(e.target.value)} 
                                />
                            </div>
                            <div className='mb-3'>
                                <label htmlFor='password' className='form-label'><b>PASSWORD</b></label>
                                <input 
                                    type='password' 
                                    className='form-control' 
                                    placeholder='Enter Password' 
                                    onChange={(e) => setPassword(e.target.value)} 
                                />
                            </div>
                            <div>
                                <button type='submit' className='btn btn-primary w-100'>SUBMIT</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
};

export default CreateUser;