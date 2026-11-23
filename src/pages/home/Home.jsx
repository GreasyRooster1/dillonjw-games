import React from 'react';
import Background from "../../login/Background.jsx";
import {Card, Flex} from "@radix-ui/themes";
import styles from "./home.module.css";
import GameCard from "./GameCard.jsx";

function Home(props) {
    return (
        <>
        <Background />
        <div className={styles.main}>
            <Flex className={styles.gameGrid} direction="row" gap="3" wrap="wrap">
                <GameCard/>
            </Flex>
        </div>
        </>
    );
}

export default Home;