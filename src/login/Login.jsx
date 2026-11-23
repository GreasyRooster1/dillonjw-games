import React from 'react';
import styles from "./login.module.css";
import {Card} from "@radix-ui/themes";
import Background from "./Background.jsx";

function Login(props) {
    return (
        <div className={styles.main}>
            <Background />
            <Card>

            </Card>
        </div>
    );
}

export default Login;