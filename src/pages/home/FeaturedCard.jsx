import React from 'react';
import styles from "./featuredCard.module.css"
import {Flex, Inset} from "@radix-ui/themes";

function FeaturedCard(props) {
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
            <Flex className={styles.overlay}>

            </Flex>
        </Flex>
    );
}

export default FeaturedCard;