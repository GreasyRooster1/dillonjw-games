import React, {useEffect} from 'react';
import Background from "../../login/Background.jsx";
import {Box, Button, Card, Flex, Grid, Separator, Text, TextField} from "@radix-ui/themes";
import styles from "./home.module.css";
import GameCard from "./GameCard.jsx";
import GameItem from "./GameItem.jsx";
import {useNavigate} from "react-router";
import FeaturedCard from "./FeaturedCard.jsx";
import BackgroundSubtle from "../../login/BackgroundSubtle.jsx";

function Home(props) {

    const [games,setGames] = React.useState(null);
    const [devGames,setDevGames] = React.useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        fetch('/api/games/').then(async r => {
            let allGames = await r.json();
            setGames(allGames.filter(g=>!g.isDev));
            setDevGames(allGames.filter(g=>g.isDev));
        })
    }, []);

    const redirectAdmin = ()=>{
        navigate("/admin");
    }
    const logout = ()=>{
        fetch('/api/logout/',{
            method:"POST",
        }).then(async r => {
            navigate("/login");
            window.location.reload();
        })
    }
    const changePassword = ()=>{
        let newPassword = prompt("Enter your new password");
        const params = new URLSearchParams({
            password: newPassword,
        });
        fetch(`/api/users/change_password?${params}`, {
            method: "POST",
        });
    }

    const createUser = ()=>{
        const formData = new FormData();
        formData.append('username', prompt("Enter the name of the new user:"));
        fetch(`/api/recruiter/new_user`, {
            method: "POST",
            body: formData,
        }).then(async r => {
            alert("done!")
        });
    }

    if(props.user.forcePasswordUpdate===1){
        return (
            <>
                <Background />

                <Flex className={styles.main} justify={"center"} align={"center"}>
                    <Card>
                        <form method="post" action="/api/users/change_password" onSubmit={()=>props.reloadUser()}>
                            <Flex direction="column">
                                <Text>You must enter a new password:</Text>
                                <TextField.Root type="password" name="password" id="password" required placeholder="password"></TextField.Root>
                                <Flex justify="end" mt="4">
                                    <Button variant="classic" type="submit">Submit</Button>
                                </Flex>
                            </Flex>
                        </form>
                    </Card>
                </Flex>
            </>
        );
    }

    return (
        <>
        <BackgroundSubtle />

        <Box className={styles.main}>
            <Flex direction="row">
                <Card className={styles.nav}>
                    <div>
                        <Text weight="bold" size="5" align="center" style={{width:"100%"}} as="div" mb="4">All Games</Text>
                        <Flex direction="column">
                            {games?
                                games.map((game,index) =>(
                                    <GameItem key={index} id={game.id} name={game.name} img={game.thumbImg}/>
                                )):""
                            }
                        </Flex>
                        {devGames&&devGames.length>0&&(<><Separator my="6" size="4" />
                        <Text weight="bold" size="5" align="center" style={{width:"100%"}} as="div">Dev Games</Text>
                        <Text size="1" align="center" style={{width:"100%"}} as="div" mb="4">Experimental games under<br/> active development</Text>
                        <Flex direction="column">
                            {devGames.map((game,index) =>(
                                    <GameItem key={index} id={game.id} name={game.name} img={game.thumbImg}/>
                                ))
                            }
                        </Flex></>)}
                    </div>
                    <Flex direction="column" style={{marginTop:"auto"}} px={"2"} gap={"2"}>
                        <Button color={"gray"} variant="surface" onClick={changePassword}>Change Password</Button>
                        <Button variant="surface" onClick={logout}>Logout</Button>
                        {props.user.role==="recruiter"&&<Button color="cyan" variant="surface" onClick={createUser}>Create User</Button>}
                        {props.user.role==="admin"&&<Button color="cyan" variant="surface" onClick={redirectAdmin}>Admin Console</Button>}
                    </Flex>
                </Card>
                <div className={styles.navBuffer}></div>
                <Flex className={styles.mainContent} direction="column" p="4">
                    <Flex justify="center" align="center" height="12vh">
                        <Text className={styles.welcome}  weight="bold">Welcome {props.user?.username}</Text>
                    </Flex>
                    <Separator my="6" size="4" />
                    {(!games||games.length<1)?
                        (
                            <Flex justify="center" align="center" flexGrow="1">
                                <div>
                                    <Text size="8" weight="bold" align="center" as="div">There are no games yet!</Text>
                                    <Text>Contact an administrator if you believe this is a mistake</Text>
                                </div>
                            </Flex>
                        ):(
                            <>
                            <Flex justify="center" align="center" height="60vh" width="100%" gap="5">
                                {games?
                                    games.map((game,index) =>(
                                        <>
                                            {game.featured?
                                                <FeaturedCard key={index} id={game.id} title={game.name} desc={game.desc} img={game.img} dateCreated={game.dateCreated} dateLastUpdated={game.dateLastUpdated}/>
                                                :"No featured games yet!"
                                            }
                                        </>
                                    )):""
                                }
                            </Flex>
                            <Separator my="6" size="4" />
                            <Grid className={styles.gameGrid} direction="row" columns={{initial:"3",sm:"4",md:"4",xl:"6"}} gap="4">
                                {games&&
                                    games.map((game,index) =>(
                                        <GameCard key={index} id={game.id} title={game.name} desc={game.desc} img={game.img} dateCreated={game.dateCreated} dateLastUpdated={game.dateLastUpdated}/>
                                    ))
                                }

                            </Grid>
                            </>
                    )}
                </Flex>
            </Flex>
        </Box>
        </>
    );
}

export default Home;