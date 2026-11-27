import React from 'react';
import {Flex,Text} from "@radix-ui/themes";
import styles from "./gameItem.module.css";
import {useNavigate} from "react-router";

function GameItem(props) {
    const navigate = useNavigate();

    const launch = ()=>{
        navigate("/game/"+props.id);
    }

    return (
        <Flex className={styles.item} gap="2" align={"center"} px="1" py="1" onClick={launch}>
            <img className={styles.img} src={props.img} alt="game icon"/>
            <Text size="4">{props.name}</Text>
        </Flex>
    );
}

export default GameItem;