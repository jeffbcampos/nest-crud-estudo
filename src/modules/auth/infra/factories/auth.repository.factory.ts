import dataSource from "typeorm/data-source";
import { AuthRepository } from "../repositories/typeorm/auth.repository";
import { User } from "src/modules/user/domain/entities/user.entity";

export const authTypeOrmFactory = (): AuthRepository => {
    const authRepository = AuthRepository.createInstance(dataSource.getRepository(User));
    return authRepository;
}