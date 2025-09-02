import React from 'react'
import background from '../assets/background.jpg';
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {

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
        navigate("/")
    }

    return (
        <>
            <div className='login' style={style}>
                <div className='head1'>
                    <h2 className='log_head'>
                        Register
                    </h2>

                    <div className='log_inp'>
                        <form onSubmit={submit}>
                            <input
                                type="text"
                                placeholder='Name'
                                required
                            />
                            <input
                                type="text"
                                placeholder='Email'
                                pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$"
                                required
                            />
                            <br />
                            <input
                                type="password"
                                placeholder='Confirm Password'
                                pattern="^(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[a-z\d@$!%*?&]{8,}$"
                                title="Password must contain at least 8 characters, including one number, and one special character"
                                required
                            />
                            <input
                                type="password"
                                placeholder='Password'
                                pattern="^(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[a-z\d@$!%*?&]{8,}$"
                                title="Password must contain at least 8 characters, including one number, and one special character"
                                required
                            />
                            <br />
                            <button className='btn-primary fw-bold mt-3'> Submit </button>
                        </form>
                        <p className='mt-2'> Already have an account <br />
                            <Link to="/" className='fw-bold'> Login </Link>
                        </p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Register