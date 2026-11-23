import React from 'react';
import Background from "../../login/Background.jsx";
import {Box, Card, Flex, Grid} from "@radix-ui/themes";
import styles from "./home.module.css";
import GameCard from "./GameCard.jsx";

function Home(props) {
    return (
        <>
        <Background />
        <Box className={styles.main} p="4">
            <Grid className={styles.gameGrid} direction="row" columns={{initial:"3",sm:"4",md:"5",xl:"7"}} gap="4" wrap="wrap">
                <GameCard/>
                <GameCard/>
                <GameCard/>
                <GameCard/>
                <GameCard/>
                <GameCard/>
                <GameCard/>
                <GameCard/>
                <GameCard/>
                <GameCard/>
            </Grid>
        </Box>
        </>
    );
}

export default Home;