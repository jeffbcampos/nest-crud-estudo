import { User } from "../../domain/entities/user.entity";
import { CreateUserDto } from "../../dtos/create-user.dto";
import { UserRepository } from "../../infra/repositories/typeorm/user.repository";

export namespace CreateUserUseCase {
    export type Input = CreateUserDto;

    export type Output = User;

    export class UseCase {
        constructor(
            private readonly userRepository: UserRepository
        ) {}

        async execute(input: Input): Promise<Output> {
            const user = await this.userRepository.create(input);
            return user;
        }
    }
}