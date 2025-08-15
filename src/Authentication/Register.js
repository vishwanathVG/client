import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"

const initialState = {
    firstName: "",
    lastName: "",
    about: "",
    email: "",
    password: "",
    confirm_password: ""
}

const Register = props => {
    const navigate = useNavigate()
    const [showErrorBlock, setShowErrorBlock] = useState(false)
    const [currentUser, setCurrentUser] = useState(initialState)

    const changeHandler = event => {
        const target = event.target
        setCurrentUser({
            ...currentUser,
            [target.name]: target.value
        })
    }

    const createUser = event => {
        event.preventDefault()
        if (currentUser.password != currentUser.confirm_password) {
            setShowErrorBlock(true)
            return;
        }

        axios.post(
            "http://127.0.0.1:5000/api/users",
            {
                first_name: currentUser.firstName,
                last_name: currentUser.lastName,
                email: currentUser.email
            },
            {
                headers: {
                    'Content-Type': 'application/json'
                }
            }
        )
            .then(response => navigate("/login"))
            .catch(error => console.log(error))

    }

    return (
        <div className="form-wrapper">
            <div className="form-header">
                <h2>Register</h2>
            </div>
            <form className="form-content">
                <div className="input-box">
                    <input
                        type="text"
                        placeholder="First Name"
                        name="firstName"
                        value={currentUser.first_name}
                        onChange={changeHandler}
                        required />
                </div>
                <div className="input-box">
                    <input
                        type="text"
                        placeholder="Last Name"
                        name="lastName"
                        value={currentUser.last_name}
                        onChange={changeHandler}
                    />
                </div>
                <div className="input-box">
                    <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="Email Address"
                        value={currentUser.email}
                        onChange={changeHandler}
                        required
                    />
                </div>
                <div className="button-box">
                    <div className="form-group row">
                        <div className="col-sm-10">
                            <button
                                type="submit"
                                className="btn btn-primary"
                                onClick={createUser}
                            >Register</button>
                        </div>
                    </div>
                </div>
            </form>
            <div className="form-footer">
                <p>
                    Already have an account?{" "}
                    <span onClick={() => navigate("/login")} className="toggle-link">
                        Login
                    </span>
                </p>
            </div>
        </div>
    )
}

export default Register