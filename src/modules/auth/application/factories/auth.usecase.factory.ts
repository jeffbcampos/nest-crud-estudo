import { JwtService } from "@nestjs/jwt";
import { authTypeOrmFactory } from "../../infra/factories/auth.repository.factory";
import { AuthUseCase } from "../usecases/auth.usecase";

export const authUseCaseFactory = (): AuthUseCase.UseCase => {
    const authRepository = authTypeOrmFactory();
    const jwtService = new JwtService({ secret: process.env.SECRET, });
    return new AuthUseCase.UseCase(authRepository, jwtService);
}