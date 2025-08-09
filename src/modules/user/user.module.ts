import { Module } from '@nestjs/common';
import { UserController } from './infra/controllers/user.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './domain/entities/user.entity';
import { UserRepository } from './infra/repositories/typeorm/user.repository';
import { userTypeOrmFactory } from './infra/factories/user-typeorm.factory';

@Module({
    imports: [TypeOrmModule.forFeature([User])],
    controllers: [UserController],
    providers: [
        UserRepository,
    ],
    exports: [UserRepository],
})
export class UserModule {}
