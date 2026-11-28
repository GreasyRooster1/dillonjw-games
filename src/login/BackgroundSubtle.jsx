import React from 'react';
import styles from "./background.module.css"
import { motion } from "motion/react";

function Background(props) {
    return (
        <div className={styles.container}>
            <svg className={styles.svg}>

                <defs>
                    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stop-color="var(--accent-a1)" />
                        <stop offset="100%" stop-color="var(--accent-a2)" />
                    </linearGradient>
                    <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stop-color="var(--accent-a3)" />
                        <stop offset="100%" stop-color="var(--accent-a1)" />
                    </linearGradient>
                    <linearGradient id="grad3" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stop-color="var(--accent-a1)" />
                        <stop offset="100%" stop-color="var(--accent-a3)" />
                    </linearGradient>
                </defs>

                <motion.rect
                    initial={{ y: 0, rotate: 37 }}
                    animate={{ y: -10, rotate: 120 }}
                    transition={{
                        repeat: Infinity,
                        repeatType: "reverse",
                        duration: 40,
                        ease: "linear",
                    }} className={styles.square} x="80vw" y="70vh" ry="60" width="40vmax" height="40vmax" transform="rotate(45)" fill="url(#grad3)"/>
                <motion.rect
                    initial={{ x: 50, rotate: 77 }}
                    animate={{ x: 20, rotate: 300 }}
                    transition={{
                        repeat: Infinity,
                        repeatType: "reverse",
                        duration: 40,
                        ease: "linear",
                    }} className={styles.square} x="7vmax" y="40vmax" ry="20" width="15vmax" height="15vmax" transform="rotate(25)" fill="url(#grad2)"/>

                <rect className={styles.square} x="5vmax" y="-10vmax" ry="20" width="15vmax" height="15vmax" transform="rotate(25)" fill="url(#grad2)"/>
                <rect className={styles.square} x="60vmax" y="-15vmax" ry="20" width="20vmax" height="20vmax" transform="rotate(151)" fill="url(#grad2)"/>
            </svg>
        </div>
    );
}

export default Background;