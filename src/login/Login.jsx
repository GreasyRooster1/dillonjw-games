import React from 'react';
import styles from "./login.module.css";
import {Button, Card, Flex, Text, TextField} from "@radix-ui/themes";
import Background from "./Background.jsx";

function Login(props) {
    return (
        <>
        <Background />
        <div className={styles.main}>
            <Card className={styles.card}>
                <form method="post" action="/api/login">
                    <Flex py="2" px="2" direction="column">

                            <Text size='8' mb="7" weight="bold">Sign In</Text>

                            <Text size='4' weight="bold">Username</Text>
                            <TextField.Root size="2" mb="4" placeholder="Enter Username" name="username" required/>
                            <Text size='4' weight="bold">Password</Text>
                            <TextField.Root size="2" mb="6" placeholder="Enter Password" name="password" type="password" required/>
                            <Flex direction="row" justify="end">
                                <Button variant="classic" color="primary" type="submit">Sign in</Button>
                            </Flex>
                    </Flex>
                </form>
            </Card>
        </div>
        </>
    );
}

export default Login;