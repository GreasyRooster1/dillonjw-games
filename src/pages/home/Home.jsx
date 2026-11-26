import React from 'react';
import Background from "../../login/Background.jsx";
import {Box, Card, Flex, Grid} from "@radix-ui/themes";
import styles from "./home.module.css";
import GameCard from "./GameCard.jsx";
import bloons from "/src/assets/bloons1.png"

function Home(props) {
    return (
        <>
        <Background />

        <Box className={styles.main}>
            <Flex direction="row">
                <Card className={styles.nav}>
                </Card>
                <div className={styles.navBuffer}></div>
                <Grid className={styles.gameGrid} p="4" direction="row" columns={{initial:"3",sm:"4",md:"4",xl:"6"}} gap="4">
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
        </Box>
        </>
    );
}

export default Home;