import React, {useEffect} from 'react';
import Background from "../../login/Background.jsx";
import {Box, Card, Flex, Grid, Separator, Text} from "@radix-ui/themes";
import styles from "./home.module.css";
import GameCard from "./GameCard.jsx";
import bloons from "/src/assets/bloons1.png"
import GameItem from "./GameItem.jsx";

function Home(props) {

    const [games,setGames] = React.useState(null);

    useEffect(() => {
        fetch('/api/games/').then(async r => {
            setGames(await r.json());
        })
    }, []);

    return (
        <>
        <Background />

        <Box className={styles.main}>
            <Flex direction="row">
                <Card className={styles.nav}>
                    <Text weight="bold" size="5" align="center" style={{width:"100%"}} as="div" mb="4">All Games</Text>
                    <Flex direction="column">
                        {games&&
                            games.map((game,index) =>(
                                <GameItem key={index} name={game.name} img={game.img}/>
                            ))
                        }
                    </Flex>
                </Card>
                <div className={styles.navBuffer}></div>
                <Flex className={styles.mainContent} direction="column" p="4">
                    <Flex justify="center" align="center" height="12vh">
                        <Text className={styles.welcome}  weight="bold">Welcome {props.user?.username}</Text>
                    </Flex>
                    <Separator my="6" size="4" />
                    <Grid className={styles.gameGrid} direction="row" columns={{initial:"3",sm:"4",md:"4",xl:"6"}} gap="4">
                        {games&&
                            games.map((game,index) =>(
                                <GameCard key={index} title={game.name} img={game.img}/>
                            ))
                        }
                    </Grid>
                </Flex>
            </Flex>
        </Box>
        </>
    );
}

export default Home;