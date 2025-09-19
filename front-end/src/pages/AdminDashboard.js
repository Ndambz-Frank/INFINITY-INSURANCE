import { useState, useEffect } from 'react'
import axios from 'axios'
import 'bootstrap/dist/css/bootstrap.min.css'
import Footer from '../components/Footer'
import Navbar7 from '../components/Navbar7'
import { Link } from 'react-router-dom'


function AdminDashboard() {
    const [users, setUsers] = useState([])

    useEffect(() => {
        axios.get('http://localhost:3001/getUsers')
        .then(users => setUsers(users.data))
        .catch(err => console.log(err))
    }, [])

    const handleDelete = (id) => {
        axios.delete('http://localhost:3001/deleteUser/'+id)
        .then(res => {console.log(res)
            window.location.reload()
        })
        .catch(errr => console.log(errr))
    }


  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
        <Navbar7 />
        <div className="d-flex justify-content-center align-items-center flex-grow-1">
            <div className='w-75 bg-white rounded shadow-lg p-4'>
            <h2 className="text-center mb-4 text-primary">Admin Dashboard</h2>
            <div className="table-responsive">
                <Link to='/createUser' className='btn btn-success'>Add User</Link>
                <table className="table table-striped table-hover table-bordered">
                <thead>
                    <tr>
                        <th><b>NO.</b></th>
                        <th>
                            <b>FULL NAMES</b>
                        </th>
                        <th>
                            <b>AGE</b>
                        </th>
                        <th>
                            <b>EMAIL</b>
                        </th>
                        <th>
                            <b>ADDRESS</b>
                        </th>
                        <th>
                            <b>PASSWORD 'hashed'</b>
                        </th>
                        <th>
                            <b>ACTIONS</b>
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {
                        users.map((user, index) => {
                            return <tr key={user._id}>
                                        <td>{index + 1}</td>
                                        <td>{user.fullName}</td>
                                        <td>{user.age}</td>
                                        <td>{user.email}</td>
                                        <td>{user.address}</td>
                                        <td>{user.password}</td>
                                        <td>
                                            <div className="d-flex gap-2">
                                                <Link to={`/updateUser/${user._id}`} className='btn btn-primary'>Update</Link>
                                                <button 
                                                    className='btn btn-danger' 
                                                    onClick={(e) => handleDelete(user._id)}
                                                >
                                                Delete
                                                </button>
                                                <button className='btn btn-success'>View</button>
                                            </div>
                                        </td>
                                    </tr>
                        })
                    }
                </tbody>
            </table>
            </div>
        </div>
        </div>
    </div>
  )
}

export default AdminDashboard;