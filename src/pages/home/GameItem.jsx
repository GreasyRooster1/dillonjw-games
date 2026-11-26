import React from 'react';
import {Flex,Text} from "@radix-ui/themes";
import styles from "./gameItem.module.css";

function GameItem(props) {
    return (
        <Flex className={styles.item} gap="2" align={"center"} px="1" py="1">
            <img className={styles.img} src={props.img} alt="game icon"/>
            <Text size="4">{props.name}</Text>
        </Flex>
    );
}

export default GameItem;