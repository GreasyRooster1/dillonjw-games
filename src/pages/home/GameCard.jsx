import React from 'react';
import {Card,Text} from "@radix-ui/themes";
import styles from "./gameCard.module.css";

function GameCard(props) {
    return (
        <Card className={styles.card}>
            <Text size="7" weight="bold">{props.title}</Text>
            <Flex></Flex>
        </Card>
    );
}

export default GameCard;