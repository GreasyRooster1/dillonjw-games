import React, {useEffect, useState} from 'react';
import { useNavigate } from "react-router";
import Background from "../../login/Background.jsx";
import styles from "./admin.module.css";
import {Box, Button, Card, Flex, Separator, Text, TextArea, TextField, RadioCards} from "@radix-ui/themes";
import Timestamp from "../../TimeStamp.jsx";


function Admin(props) {
    const navigate = useNavigate();

    const [users,setUsers] = useState([]);

    useEffect(() => {
        console.log(props.user)
        if(props.user.role !== "admin") {
            navigate("/home", { replace: true });
        }
    },[props.user]);

    const getUsers = () => {
        fetch('/api/admin/get_all_users').then(async r => {
            setUsers(await r.json());
        })
    }

    return (
        <>
            <Background />

            <Box className={styles.main} p="4">
                <Flex justify="center" align="center" my="5">
                    <Text size="9" weight="bold">Admin Console</Text>
                </Flex>
                <Separator size="4"/>
                <Flex my="5" gap="4">
                    <Card>
                        <Text size="4" weight="bold">Create Game</Text>
                        <form method="post" action="/api/admin/new_game">
                            <Flex direction="column">
                                <label htmlFor="name">Name:</label>
                                <TextField.Root id="name" name="name" required/>

                                <label htmlFor="desc">Description:</label>
                                <TextArea id="desc" name="desc" required/>

                                <label htmlFor="runtime">Runtime:</label>
                                <RadioCards.Root name="runtime" id="runtime" defaultValue="p5js" columns={{ initial: "1", sm: "3" }}>
                                    <RadioCards.Item value="p5js">
                                        <Flex direction="column" width="100%">
                                            <Text weight="bold">P5js</Text>
                                        </Flex>
                                    </RadioCards.Item>
                                    <RadioCards.Item value="p5js_raw">
                                        <Flex direction="column" width="100%">
                                            <Text weight="bold">P5js Raw</Text>
                                        </Flex>
                                    </RadioCards.Item>
                                </RadioCards.Root>

                                <label htmlFor="data">Code:</label>
                                <TextArea id="data" name="data" style={{minHeight:"320px"}} required/>

                                <Button variant="classic" type="submit" mt="4">Post Game</Button>
                            </Flex>
                        </form>
                    </Card>

                    <Flex direction="column" gap="4">
                        <Card>
                            <Text size="4" weight="bold">Create User</Text>
                            <form method="post" action="/api/admin/new_user">
                                <Flex direction="column">
                                    <label htmlFor="username">Username:</label>
                                    <TextField.Root id="username" name="username" required/>

                                    <Button variant="classic" type="submit" mt="4">Create User</Button>
                                </Flex>
                            </form>
                        </Card>
                        <Card>
                            <Text size="4" weight="bold">Update Game</Text>
                            <form method="post" action="/api/admin/update_game">
                                <Flex direction="column">
                                    <label htmlFor="id">Id:</label>
                                    <TextField.Root type="number" id="id" name="id" required/>
                                    <label htmlFor="version">Version:</label>
                                    <TextField.Root id="version" name="version" required/>
                                    <label htmlFor="data">Code:</label>
                                    <TextArea id="data" name="data" style={{minHeight:"320px"}} required/>
                                    <RadioCards.Root name="is_dev" id="is_dev" defaultValue="release" my="4" columns={{ initial: "1", sm: "3" }}>
                                        <RadioCards.Item value="release">
                                            <Flex direction="column" width="100%">
                                                <Text weight="bold">Release</Text>
                                            </Flex>
                                        </RadioCards.Item>
                                        <RadioCards.Item value="dev">
                                            <Flex direction="column" width="100%">
                                                <Text weight="bold">Dev</Text>
                                            </Flex>
                                        </RadioCards.Item>
                                    </RadioCards.Root>
                                    <Button variant="classic" type="submit" mt="4">Update Game</Button>
                                </Flex>
                            </form>
                        </Card>
                    </Flex>
                    <Flex direction="column" gap="4">
                        <Card>
                            <Text size="4" weight="bold">Feature Game</Text>
                            <form method="post" action="/api/admin/feature_game">
                                <Flex direction="column">
                                    <label htmlFor="id">Id:</label>
                                    <TextField.Root type="number" id="id" name="id" required/>
                                    <RadioCards.Root name="feature" id="feature" defaultValue="yes" my="4" columns={{ initial: "1", sm: "3" }}>
                                        <RadioCards.Item value="yes">
                                            <Flex direction="column" width="100%">
                                                <Text weight="bold">Add Feature</Text>
                                            </Flex>
                                        </RadioCards.Item>
                                        <RadioCards.Item value="no">
                                            <Flex direction="column" width="100%">
                                                <Text weight="bold">Remove Feature</Text>
                                            </Flex>
                                        </RadioCards.Item>
                                    </RadioCards.Root>
                                    <Button variant="classic" type="submit" mt="4">Feature Game</Button>
                                </Flex>
                            </form>
                        </Card>
                        <Card>
                            <Text size="4" weight="bold">Update Image</Text>
                            <form method="post" action="/api/admin/update_img">
                                <Flex direction="column">
                                    <label htmlFor="id">Id:</label>
                                    <TextField.Root type="number" id="id" name="id" required/>
                                    <label htmlFor="thumb">Thumb:</label>
                                    <TextField.Root id="thumb" name="thumb" required/>
                                    <label htmlFor="main">Main:</label>
                                    <TextField.Root id="main" name="main" required/>
                                    <Button variant="classic" type="submit" mt="4">Update Image</Button>
                                </Flex>
                            </form>
                        </Card>
                    </Flex>

                </Flex>
                <Flex direction="column" gap="4" align="center">
                    <Card style={{minWidth:"540px",width:"50%"}}>
                        <Flex direction="column" >
                            <Text size="4" weight="bold">View Users</Text>
                            <div>
                                {users&&users.map((user,i) =>
                                    <Card>
                                        {user.id} - <strong>{user.username}</strong> ({user.role}) | join: <Timestamp unix={user.dateCreated}/> | seen: <Timestamp unix={user.dateLastLogin}/> | pu:{user.forcePasswordUpdate}
                                    </Card>
                                )}
                            </div>
                            <Button onClick={getUsers}>Load Users</Button>
                        </Flex>
                    </Card>
                </Flex>
            </Box>
        </>
    );
}

export default Admin;