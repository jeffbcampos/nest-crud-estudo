import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { IUserRepository } from 'src/modules/user/domain/repositories/IUser.repository';
import { User } from 'src/modules/user/domain/entities/user.entity';
import { v4 as uuid } from 'uuid';
import { CreateUserUseCase } from 'src/modules/user/application/usecases/create-user.usecase';
import { UpdateUserDto } from 'src/modules/user/dtos/update-user.dto';

@Injectable()
export class UserRepository implements IUserRepository {
    private static instance: UserRepository;

    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>
    ) {}

    public static createInstance(userRepository: Repository<User>): UserRepository {
        if (!UserRepository.instance) {
            UserRepository.instance = new UserRepository(userRepository);
        }
        return UserRepository.instance;
    }

    async findAll(): Promise<User[]> {
        return this.userRepository.find();
    }

    async findById(id: string): Promise<User | null> {
        return this.userRepository.findOne({
            where: {
                id: id
            }
        })
    }

    async create(body: CreateUserUseCase.Input): Promise<CreateUserUseCase.Output> {
        const userExisting = await this.userRepository.findOne({
            where: {
                email: body.email
            }
        });

        if(userExisting) {
            throw new Error('User already exists');
        }

        const user = this.userRepository.create({
            id: uuid(),
            name: body.name,
            email: body.email,
            password: body.password,
            createdAt: new Date(),
            updatedAt: new Date(),
            deletedAt: null
        });

        return this.userRepository.save(user);
    }

    async update(id: string, user: UpdateUserDto): Promise<User> {
        await this.userRepository.update(id, user);
        return this.userRepository.findOne({ where: { id } });
    }

}
