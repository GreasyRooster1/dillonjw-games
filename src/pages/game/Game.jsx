import React, {useEffect, useState} from 'react';
import styles from './game.module.css';
import {Flex} from "@radix-ui/themes";
import {useParams} from "react-router";

function Game(props) {
    const { id } = useParams();
    const [game, setGame] = useState([]);

    useEffect(() => {
        fetch('/api/games/single?id='+id).then(async r => {
            setGame(await r.json());
        })
    }, []);

    return (
        <Flex className={styles.main}>

        </Flex>
    );
}

export default Game;