import { useState, useEffect } from "react";
import { users } from "../data/users";
const Profile = () => {
    const local = localStorage.getItem('id');
    const id = JSON.parse(local);
    const [user, setUser] = useState({});
    function GetUser() {
        const user = users.find((user) => user.id === id);
        if(user === undefined || user === null){
            window.location.href = '/login';
        }
        console.log(user);
        setUser(user);
    }
    useEffect(() => {
        GetUser();
    }, []);
    const LogOut = () => {
        localStorage.removeItem('id');
        window.location.href = '/login';
    }
    return (
        <div>
            <h1>Profile</h1>
            <p>{user.email}</p>
            <img src={user.avatar} />
            <button onClick={LogOut}>LogOut</button>
        </div>
    );
}
export default Profile;