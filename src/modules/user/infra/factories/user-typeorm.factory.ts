import { UserRepository } from "../repositories/typeorm/user.repository";
import { User } from "../../domain/entities/user.entity";
import dataSource from "typeorm/data-source";

export const userTypeOrmFactory = (): UserRepository => {
    const userRepository = UserRepository.createInstance(dataSource.getRepository(User));
    return userRepository;
}