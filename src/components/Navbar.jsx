import React from "react"
import "../CSS/navbar.css"
import { Link } from 'react-router-dom';
import { useState } from "react";


const Navbar = ()=>{
    const [isShowLogin, setIsShowLogin] = useState(false);

    const showLogin = ()=>{
        setIsShowLogin((prev)=> !prev)

    }

    let date = new Date()
    let localDate = date.toLocaleString()
    return(
        <nav>
            <div className="dateTime">
                <p>{localDate}</p>
                <Link className="links">Contact Us</Link>
                <Link className="links">Location</Link>
                <Link className="links">Learn</Link>
            
            </div>



             <div className="navbar">
            
            <div className="logo">
                <img src="" alt="" />
                <h2>MoStone<br/> Financial</h2>
            </div>

            <div className="middle-Navbar">
                <Link className="links">Credit Cards</Link>
                <Link className="links">Loans</Link>
                <Link className="links">Home Loans</Link>
                <Link className="links" >Plan & Invest</Link>
                <Link className="links">Business</Link>
            </div>
            <div className="righNavbar">
                <select className="selection">
                    <option value="">Open Account</option>
                    <option value="checking"><Link>Checking</Link></option>
                    <option value="saving"><Link>Saving</Link></option>
                    <option value="personal loans"><Link>Personal Loans</Link></option>
                    <option value="auto loans"><Link>Auto Loans</Link></option>
                    <option value="mortgage">Mortgage</option>

                </select>

                

                <div className="login-div">
                <button className="loginBtn" onClick={showLogin}>Login</button>
                {isShowLogin?(
                    <div className="account_login" >
                    <h3>Account Login</h3>
                    <input type="text" placeholder="Login ID" required/>
                    <input type="password" placeholder="Password"    required className="password"/>
            
                    <div className="account-Loginregister">
                        <button className="account-btn btnn">Login</button>
                        <button className="account-btn">Register</button>
                    </div>

                    <Link className="forgotLogin">Forgot Password/Login ID?</Link>
                </div>

                ):
                (
                    <></>
                )
                }
                

                
            </div>

            </div>
            
        </div>

        </nav>
       

    )


};


export default Navbar;