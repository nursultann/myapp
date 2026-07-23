import { useEffect, useState } from "react";
import { users } from "../data/users";
const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    function SignIn(){
        const user = users.find((u) => u.email === email && u.password === password);
        if(user != undefined && user != null){
            console.log(user);
            localStorage.setItem('id', JSON.stringify(user.id));
            window.location.href = '/profile';
        }else{
            console.log('error');
        }
    }
    useEffect(() => {
        const local = localStorage.getItem('id');
        const id = JSON.parse(local);
        const user = users.find((user) => user.id === id);
        if(user != undefined && user != null){
            window.location.href = '/profile';
        }
    }, []);
    return (
        <div>
            <h1>login</h1>
            <input type="text" placeholder="email" onChange={(e) => setEmail(e.target.value)} />
            <input type="password" placeholder="password" onChange={(e) => setPassword(e.target.value)} />
            <button onClick={SignIn} className="text-white bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">SignIn</button>
            

        </div>
    )
}
export default Login;
