import React from 'react';
import {Card, Flex, Inset, Text} from "@radix-ui/themes";
import styles from "./gameCard.module.css";

function GameCard(props) {
    return (
        <Card className={styles.card}>
            <Inset clip="padding-box" side="top" pb="current">
                <img
                    src={props.img}
                    alt={props.title}
                    style={{
                        display: "block",
                        objectFit: "cover",
                        width: "100%",
                        height: "50%",
                        backgroundColor: "var(--gray-5)",
                    }}
                />
            </Inset>
            <Text size="8" weight="bold">{props.title}</Text>
            <Flex></Flex>
        </Card>
    );
}

export default GameCard;