import "reflect-metadata";
import { DataSource } from "typeorm";

export const AppDataSource = new DataSource({
    type: "postgres", 
    host: "localhost",
    port: 5432,
    username: "postgres",
    password: "root",
    database: "V-A",
    synchronize: true,
    logging: false,
    entities: ["src/Entity/*.ts"],
    migrations: [],
    subscribers: [],
});