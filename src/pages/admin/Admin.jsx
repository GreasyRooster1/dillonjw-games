import React, {useEffect} from 'react';
import { useNavigate } from "react-router";
import Background from "../../login/Background.jsx";
import styles from "./admin.module.css";
import {Box, Button, Card, Flex, Separator, Text, TextArea, TextField} from "@radix-ui/themes";


function Admin(props) {
    const navigate = useNavigate();
    useEffect(() => {
        console.log(props.user)
        if(props.user.role !== "admin") {
            navigate("/home", { replace: true });
        }
    },[props.user]);

    return (
        <>
            <Background />

            <Box className={styles.main} p="4">
                <Flex justify="center" align="center" my="5">
                    <Text size="9" weight="bold">Admin Console</Text>
                </Flex>
                <Separator size="4"/>
                <Flex mt="5">
                    <Card>
                        <Text size="4" weight="bold">Create Game</Text>
                        <form>
                            <label htmlFor="name">Name:</label>
                            <TextField.Root type="text" id="name" name="name" required/>

                            <label htmlFor="desc">Description:</label>
                            <TextArea type="text" id="desc" name="desc" required/>

                            <Button variant="classic" type="submit" mt="4">Send Message</Button>
                        </form>
                    </Card>
                </Flex>
            </Box>
        </>
    );
}

export default Admin;