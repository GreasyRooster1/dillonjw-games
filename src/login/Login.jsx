import React from 'react';
import styles from "./login.module.css";
import {Card} from "@radix-ui/themes";
import Background from "./Background.jsx";

function Login(props) {
    return (
        <>
        <Background />
        <div className={styles.main}>
            <Card className={styles.card}>

            </Card>
        </div>
        </>
    );
}

export default Login;