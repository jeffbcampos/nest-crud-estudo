import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { IUserRepository } from 'src/modules/user/domain/repositories/IUser.repository';
import { User } from 'src/modules/user/domain/entities/user.entity';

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

    async create(body: User): Promise<User> {
        const userExisting = await this.userRepository.findOne({
            where: {
                email: body.email
            }
        })

        if(userExisting) {
            throw new Error('User already exists');
        }

        const user = await this.userRepository.save({
            name: body.name,
            email: body.email,
            password: body.password
        })

        return this.userRepository.create(user);
    }
}
