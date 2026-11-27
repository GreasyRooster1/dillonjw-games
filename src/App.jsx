
import './App.css'
import {BrowserRouter, Route, Routes} from "react-router";
import Home from "./pages/home/Home.jsx";
import Admin from "./pages/admin/Admin.jsx";
import Background from "./login/Background.jsx";
import styles from "./pages/home/home.module.css";
import React, {useEffect} from "react";

function App() {
    const [user,setUser] = React.useState(null);
    const [reloadUserState,setReloadUserState] = React.useState(null);

    useEffect(() => {
        fetch('/api/users/me').then(async r => {
            setUser(await r.json());
        })
    }, [reloadUserState]);

    const reloadUser = () => {
        setReloadUserState(reloadUserState+1);
    }

    if(!user){
        return (<></>);
    }
    return (
      <BrowserRouter>
          <Routes>
              <Route path="/home" element={<Home user={user} reloadUser={reloadUser}/>} />
              <Route path="/admin" element={<Admin user={user}/>} />
          </Routes>
      </BrowserRouter>
    )
}

export default App
