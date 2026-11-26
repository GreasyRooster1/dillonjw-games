import express from "express";
import {DatabaseSync} from "node:sqlite";

export const DB_FILE = "app.db"

export const db = new DatabaseSync('DB_FILE');
