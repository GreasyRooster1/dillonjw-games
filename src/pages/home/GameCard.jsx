import React from 'react';
import {Badge, Button, Card, Flex, Inset, Text} from "@radix-ui/themes";
import styles from "./gameCard.module.css";
import {useNavigate} from "react-router";

function GameCard(props) {
    const navigate = useNavigate();

    const launch = ()=>{
        navigate("/game/"+props.id);
    }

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
            <Badge variant="solid" color="indigo" ml="2" size="1" className={styles.badge}>New</Badge>
            <Flex direction="column" justify="between">
                <Flex align="end">
                    <Text size="8" weight="bold" align="center">{props.title}</Text>

                </Flex>
                <Text size="3" >{props.desc}</Text>
                <Flex flexGrow="1" direction="row" justify="end" style={{marginTop:"auto",bottom:0,right:0,position:"absolute"}} p="3">
                    <Button onClick={launch} variant="classic">Launch</Button>
                </Flex>
            </Flex>
        </Card>
    );
}

export default GameCard;