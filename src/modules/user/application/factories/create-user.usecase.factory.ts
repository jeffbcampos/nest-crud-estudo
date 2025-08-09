import { userTypeOrmFactory } from "../../infra/factories/user-typeorm.factory";
import { CreateUserUseCase } from "../usecases/create-user.usecase";

export const createUserUseCaseFactory = (): CreateUserUseCase.UseCase => {
    const userRepository = userTypeOrmFactory();
    return new CreateUserUseCase.UseCase(userRepository);
}