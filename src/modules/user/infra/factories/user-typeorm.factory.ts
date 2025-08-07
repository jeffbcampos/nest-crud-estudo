import { DataSource } from "typeorm";
import { UserRepository } from "../repositories/typeorm/user.repository";
import { User } from "../../domain/entities/user.entity";


export const userTypeOrmFactory = (): UserRepository => {
    const dataSource = new DataSource({
        type: "postgres",
        host: process.env.DB_HOST,
        port: 5432,
        username: process.env.DB_USERNAME,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_DATABASE,
        entities: [User],
        synchronize: true,
    });

    const userRepository = UserRepository.createInstance(dataSource.getRepository(User));
    return userRepository;
}