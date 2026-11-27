import React, {useEffect, useState} from 'react';
import styles from './game.module.css';
import {Box, Button, Flex} from "@radix-ui/themes";
import {useParams} from "react-router";

function Game(props) {
    const { id } = useParams();
    const [game, setGame] = useState([]);
    const [reloadKey, setReloadKey] = useState(0);

    const handleReload = () => {
        setReloadKey((prev) => prev + 1);
    };

    useEffect(() => {
        fetch('/api/games/single?id='+id).then(async r => {
            setGame(await r.json());
        })
    }, []);

    return (
        <>
        <Box className={styles.overlay}>
         <Button variant="outline" onClick={handleReload}>Reset</Button>
        </Box>
        <Flex justify="center" align="center" direction="row" className={styles.main}>
            <iframe
                className={styles.frame}
                key={reloadKey}
                src={"/api/games/runtime?id="+id}
            />
        </Flex>
        </>
    );
}

export default Game;