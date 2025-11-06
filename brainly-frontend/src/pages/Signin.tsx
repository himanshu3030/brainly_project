import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { useState } from "react";
import axios from "axios";

export function Signin() {
    const[username, setusername] = useState('')
    const[password, setpassword] = useState('')
    return (
        <div>
            <div className='bg-slate-300 w-screen h-screen flex justify-center items-center'>
                <span className="p-4 bg-white flex flex-col gap-3 justify-center items-center rounded-md">

                    <h1>Welcome</h1>
                    <div className=" flex flex-col gap-2">
                        <Input onChange={(value)=>{
                            setusername(value)
                        }} placeholder="Email" type="text" id="email" />
                        <Input onChange={(value)=>{
                            setpassword(value)
                        }} placeholder="Password" type="text" id="password" />
                        <Button onClick={()=>{
                            axios.post("http://localhost:3000/api/v1/signin",{
                                username,
                                password
                            }).then((res)=>{
                            localStorage.setItem("token", res.data.token)
                            console.log(localStorage.getItem('token'))
                            // console.log(res.token)
                            })
                        }} text="Sign in" variant="primary" />
                    </div>
                </span>

            </div>
        </div>
    )
}