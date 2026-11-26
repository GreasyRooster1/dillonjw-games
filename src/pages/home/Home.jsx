import React, {useEffect} from 'react';
import Background from "../../login/Background.jsx";
import {Box, Card, Flex, Grid, Separator, Text} from "@radix-ui/themes";
import styles from "./home.module.css";
import GameCard from "./GameCard.jsx";
import bloons from "/src/assets/bloons1.png"

function Home(props) {
    const [user,setUser] = React.useState(null);

    useEffect(() => {
        fetch('/api/users/me').then(async r => {
            setUser(await r.json());
        })
    }, []);

    return (
        <>
        <Background />

        <Box className={styles.main}>
            <Flex direction="row">
                <Card className={styles.nav}>

                </Card>
                <div className={styles.navBuffer}></div>
                <Flex className={styles.mainContent} direction="column" p="4">
                    <Flex justify="center" align="center" height="12vh">
                        <Text className={styles.welcome}  weight="bold">Welcome {user?.username}</Text>
                    </Flex>
                    <Separator my="6" size="4" />
                    <Grid className={styles.gameGrid} direction="row" columns={{initial:"3",sm:"4",md:"4",xl:"6"}} gap="4">
                        <GameCard title={"Bloons"} img={bloons}/>
                        <GameCard title={"Bloons"} img={bloons}/>
                        <GameCard title={"Bloons"} img={bloons}/>
                        <GameCard title={"Bloons"} img={bloons}/>
                        <GameCard title={"Bloons"} img={bloons}/>
                        <GameCard title={"Bloons"} img={bloons}/>
                        <GameCard title={"Bloons"} img={bloons}/>
                        <GameCard title={"Bloons"} img={bloons}/>
                        <GameCard title={"Bloons"} img={bloons}/>
                    </Grid>
                </Flex>
            </Flex>
        </Box>
        </>
    );
}

export default Home;