import React, {useEffect, useState} from 'react';
import styles from './game.module.css';
import {Box, Button, Flex} from "@radix-ui/themes";
import {useNavigate, useParams} from "react-router";

function Game(props) {
    const { id } = useParams();
    const [game, setGame] = useState([]);
    const [reloadKey, setReloadKey] = useState(0);
    const navigate = useNavigate();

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
            <Button variant="outline" color="gray" onClick={()=>navigate("/home")}>Home</Button>
            <Button variant="outline" onClick={handleReload} ml="1">Reset</Button>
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