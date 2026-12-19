import React from 'react';
import {Button, Card, Flex} from "@radix-ui/themes";
import Timestamp from "../../TimeStamp.jsx";

function UserItem(props) {
    let user = props.user;

    const changeRole = (id) => {
        const params = new URLSearchParams({
            id: id,
            role: prompt("what role?"),
        });
        fetch(`/api/admin/change_user_role?${params}`,{
            method: 'POST',
        }).then(async r => {
            alert("done!")
        })
    }

    return (
        <Card>
            <Flex direction="row" align={"center"} justify={"between"}>
                <span>
                    {user.id} - <strong>{user.username}</strong> ({user.role}) | join: <Timestamp unix={user.dateCreated}/> | seen: <Timestamp unix={user.dateLastLogin}/> | pu:{user.forcePasswordUpdate}
                </span>
                <span>
                    <Button size="1" onClick={()=>changeRole(user.id)}>Change Role</Button>
                    {/*<Button size="1">Delete</Button>*/}
                </span>
            </Flex>
        </Card>
    );
}

export default UserItem;