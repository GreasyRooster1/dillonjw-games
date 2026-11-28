import React from 'react';
import styles from "./featuredCard.module.css"
import {Button, Flex, Inset, Text} from "@radix-ui/themes";
import {useNavigate} from "react-router";

function FeaturedCard(props) {
    const navigate = useNavigate();

    const launch = ()=>{
        navigate("/game/"+props.id);
    }

    return (
        <Flex className={styles.card}>
            <img
                src={props.img}
                alt={props.title}
                style={{
                    display: "block",
                    objectFit: "cover",
                    width: "100%",
                    height: "100%",
                    backgroundColor: "var(--gray-5)",
                }}
            />
            <Flex className={styles.overlay} p="4" direction="column" justify="between">
                <Flex direction="column">
                    <Text size="8" weight="bold">{props.title}</Text>
                    <Text size="3" mt="3">{props.desc}</Text>
                </Flex>
                <Flex justify="end">
                    <Button variant="classic" size="3" onClick={launch}>Launch</Button>
                </Flex>
            </Flex>
        </Flex>
    );
}

export default FeaturedCard;