import axios from "axios"
import { useEffect, useState } from "react"

const Users = () => {
    const [users, setUsers] = useState([])

    useEffect(() => {
        const token = localStorage.getItem('accessToken');
        axios.get(
            "http://127.0.0.1:5000/api/users",
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        )
            .then(response => setUsers(response.data))
            .catch(error => console.log(error))
    }, [])


    return (
        <div className="container mt-5">
            {
                users && users.length > 0 ? <table className="table table-bordered">
                    <thead>
                        <tr>
                            <th>First Name</th>
                            <th>Last Name</th>
                            <th>Email</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user.id}>
                                <td>{user.first_name}</td>
                                <td>{user.last_name}</td>
                                <td>{user.email}</td>
                            </tr>
                        ))}
                    </tbody>
                </table> : <h2>No users Found</h2>
            }

        </div>
    );
}

export default Users