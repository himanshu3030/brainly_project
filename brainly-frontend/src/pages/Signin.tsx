import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";

export function Signin() {
    return (
        <div>
            <div className='bg-slate-300 w-screen h-screen flex justify-center items-center'>
                <span className="p-4 bg-white flex flex-col gap-3 justify-center items-center rounded-md">

                    <h1>Welcome</h1>
                    <div className=" flex flex-col gap-2">
                        <Input placeholder="Email" type="text" id="email" />
                        <Input placeholder="Password" type="text" id="password" />
                        <Button text="Sign in" variant="primary" />
                    </div>
                </span>

            </div>
        </div>
    )
}