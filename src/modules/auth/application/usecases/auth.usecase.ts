import { User } from "src/modules/user/domain/entities/user.entity";
import { IAuthRepository } from "../../domain/repositories/IAuthRepository";
import { JwtService } from "@nestjs/jwt";
import { JwtPayload } from "../../domain/entities/jwt.entity";

export namespace AuthUseCase {
    export type Input = {
        email: string;
        password: string;
    };

    export type Output = {
        token: string;
    };

    export class UseCase {
        constructor(
            private readonly authRepository: IAuthRepository,
            private readonly jwtService: JwtService,
        ) {}

        async execute(input: Input): Promise<Output> {
            const user = await this.authRepository.login(input);
            const token = this.jwtService.sign({
                id: user.id,
                email: user.email,
                name: user.name,
            });
            return { token };
        }
    }
}