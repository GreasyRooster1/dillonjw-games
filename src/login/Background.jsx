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
                        <stop offset="100%" stop-color="var(--accent-a5)" />
                    </linearGradient>
                    <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stop-color="var(--accent-a3)" />
                        <stop offset="100%" stop-color="var(--accent-a7)" />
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
                    }}
                    className={styles.square} x="-10vmax" y="-20vmax" ry="60" width="40vmax" height="40vmax" transform="rotate(45)" fill="url(#grad3)"/>
                <motion.rect
                    initial={{ y: 100, rotate: -30,x:-10 }}
                    animate={{ y: -40, rotate: 30,x:40 }}
                    transition={{
                        repeat: Infinity,
                        repeatType: "reverse",
                        duration: 40,
                        ease: "linear",
                    }} className={styles.square} x="50vmax" y="40vmax" ry="60" width="40vmax" height="40vmax" transform="rotate(45)" fill="url(#grad3)"/>

                <rect className={styles.square} x="20vmax" y="10vmax" ry="20" width="10vmax" height="10vmax" transform="rotate(45)" fill="url(#grad1)"/>
                <rect className={styles.square} x="65vmax" y="25vmax" ry="20" width="15vmax" height="15vmax" transform="rotate(25)" fill="url(#grad1)"/>
                <rect className={styles.square} x="80vmax" y="50vmax" ry="20" width="20vmax" height="20vmax" transform="rotate(151)" fill="url(#grad2)"/>
                <motion.rect
                    initial={{ y: 100, rotate: -70,x:-10 }}
                    animate={{ y: -40, rotate: -30,x:40 }}
                    transition={{
                        repeat: Infinity,
                        repeatType: "reverse",
                        duration: 50,
                        ease: "linear",
                    }} className={styles.square} x="45vmax" y="10vmax" ry="20" width="15vmax" height="15vmax" transform="rotate(25)" fill="url(#grad1)"/>
                <rect className={styles.square} x="90vmax" y="15vmax" ry="20" width="20vmax" height="20vmax" transform="rotate(151)" fill="url(#grad2)"/>
                <rect className={styles.square} x="-15vmax" y="20vmax" ry="20" width="20vmax" height="20vmax" transform="rotate(151)" fill="url(#grad1)"/>
                <rect className={styles.square} x="5vmax" y="50vmax" ry="20" width="15vmax" height="15vmax" transform="rotate(25)" fill="url(#grad1)"/>
                <motion.rect
                    initial={{ y: 10, rotate: 35,x:0 }}
                    animate={{ y: -20, rotate: 60,x:40 }}
                    transition={{
                        repeat: Infinity,
                        repeatType: "reverse",
                        duration: 55,
                        ease: "linear",
                    }} className={styles.square} x="21vmax" y="64vmax" ry="20" width="20vmax" height="20vmax" transform="rotate(151)" fill="url(#grad1)"/>
                <motion.rect
                    initial={{ y: -30, rotate: -70,x:-10 }}
                    animate={{ y: 100, rotate: -30,x:40 }}
                    transition={{
                        repeat: Infinity,
                        repeatType: "reverse",
                        duration: 60,
                        ease: "linear",
                    }} className={styles.square} x="15vmax" y="30vmax" ry="20" width="15vmax" height="15vmax" transform="rotate(25)" fill="url(#grad2)"/>
                <rect className={styles.square} x="40vmax" y="34vmax" ry="20" width="20vmax" height="20vmax" transform="rotate(151)" fill="url(#grad1)"/>
                <rect className={styles.square} x="5vmax" y="-10vmax" ry="20" width="15vmax" height="15vmax" transform="rotate(25)" fill="url(#grad2)"/>
                <motion.rect
                    initial={{ y: 10, rotate: 35,x:0 }}
                    animate={{ y: -20, rotate: 60,x:40 }}
                    transition={{
                        repeat: Infinity,
                        repeatType: "reverse",
                        duration: 55,
                        ease: "linear",
                    }} className={styles.square} x="60vmax" y="-15vmax" ry="20" width="20vmax" height="20vmax" transform="rotate(151)" fill="url(#grad2)"/>
            </svg>
        </div>
    );
}

export default Background;