import React from 'react'
import background from '../assets/background.jpg';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {

    const navigate = useNavigate();

    const style = {
        backgroundImage: `url(${background})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '100vh',
        width: '100%',
    };

    const submit = (e) => {
        
        e.preventDefault();
        navigate('/home');
    }

    return (
        <>
            <div className='login' style={style}>
                <div className='head'>
                    <h2 className='log_head'>
                        Login
                    </h2>

                    <div className='log_inp'>
                        <form onSubmit={submit}>
                            <input
                                type="text"
                                placeholder='UserName'
                                required
                            />
                            <br />
                            <input
                                type="password"
                                placeholder='Password'
                                pattern="^(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[a-z\d@$!%*?&]{8,}$"
                                title="Password must contain at least 8 characters, including one number, and one special character"
                                required
                            />
                            <br />
                            <input className='inp' type="checkbox" /><label htmlFor="check">Remember Me</label>
                            <br />
                            <button className='btn-primary fw-bold mt-3'> Submit </button>
                        </form>
                        <p className='mt-2'>Don't have an account? <br />
                            <Link to="/register" className='fw-bold'> Register </Link>
                        </p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Login