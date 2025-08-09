import { DataSource } from "typeorm";
import dotenv from 'dotenv';
import { User } from "src/modules/user/domain/entities/user.entity";
dotenv.config();

const dataSource = new DataSource({
        type: 'postgres',
        host: process.env.DB_HOST,
        port: parseInt(process.env.DB_PORT),
        username: process.env.DB_USERNAME,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        synchronize: true,
        entities: [User]
});

export default dataSource;
