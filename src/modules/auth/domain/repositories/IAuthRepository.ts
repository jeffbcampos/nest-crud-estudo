import { User } from "src/modules/user/domain/entities/user.entity";
import { AuthUseCase } from "../../application/usecases/auth.usecase";

export interface IAuthRepository {
    login(body: object): Promise<User>;
}