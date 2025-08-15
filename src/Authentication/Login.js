import { useContext, useState } from "react"
import { useNavigate } from 'react-router-dom';
import axios from "axios";
import { AuthContext } from "./Context";

const LoginForm = props => {
    const { login } = useContext(AuthContext)
    const navigate = useNavigate();

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const loginHandle = event => {
        event.preventDefault()
        login({ email, password })
    };

    return (
        <div className="form-wrapper">
            <div className="form-header">
                <h2>Login</h2>
            </div>
            <form className="form-content">
                <div className="input-box">
                    <input
                        type="email"
                        id="email"
                        name="email"
                        onChange={event => setEmail(event.target.value)}
                        placeholder="Email Address"
                        required
                    />
                </div>
                <div className="input-box">
                    <input
                        type="password"
                        id="password"
                        name="password"
                        onChange={event => setPassword(event.target.value)}
                        placeholder="Password"
                        required
                    />
                </div>
                <div className="button-box">
                    <div className="form-group row">
                        <div className="col-sm-10">
                            <button
                                type="submit"
                                className="btn btn-primary"
                                onClick={loginHandle}
                            >Login</button>
                        </div>
                    </div>
                </div>
            </form>
            <div className="form-footer">
                <p>
                    Don't have an account?{" "}
                    <span onClick={() => navigate("/register")} className="toggle-link">
                        Register
                    </span>
                </p>
            </div>
        </div>
    )
}

export default LoginForm

