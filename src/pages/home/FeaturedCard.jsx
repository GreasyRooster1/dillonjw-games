import React from 'react';
import styles from "./featuredCard.module.css"
import {Flex, Inset} from "@radix-ui/themes";

function FeaturedCard(props) {
    return (
        <Flex className={styles.card}>
            <Inset>t</Inset>
        </Flex>
    );
}

export default FeaturedCard;