import { Injectable } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { InjectRepository } from "@nestjs/typeorm";
import { AuthUseCase } from "src/modules/auth/application/usecases/auth.usecase";
import { Auth } from "src/modules/auth/domain/entities/auth.entity";
import { IAuthRepository } from "src/modules/auth/domain/repositories/IAuthRepository";
import { User } from "src/modules/user/domain/entities/user.entity";
import { Repository } from "typeorm";

@Injectable()
export class AuthRepository implements IAuthRepository {
    private static instance: AuthRepository;

    constructor(
        @InjectRepository(User)
        private readonly authRepository: Repository<User>,
    ) {}

    public static createInstance(authRepository: Repository<User>): AuthRepository {
        if (!AuthRepository.instance) {
            AuthRepository.instance = new AuthRepository(authRepository);
        }
        return AuthRepository.instance;
    }

    async login(body: AuthUseCase.Input): Promise<User> {
        const user = await this.authRepository.findOne({ where: { email: body.email } });

        if (!user) throw new Error("User not found");        

        return user;
    }
}