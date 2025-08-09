import { Body, Controller, Delete, Get, HttpException, Param, ParseIntPipe, Patch, Post, Put } from '@nestjs/common';
import { CreateUserDto } from '../../dtos/create-user.dto';
import { UpdateUserDto } from '../../dtos/update-user.dto';
import { UserRepository } from '../repositories/typeorm/user.repository';
import { createUserUseCaseFactory } from '../../application/factories/create-user.usecase.factory';

@Controller('users')
export class UserController {
    constructor(
        private readonly userRepository: UserRepository
    ) {}    

    @Get()
    async findAll() {
        return await this.userRepository.findAll();
    }

    @Get(':id')
    async findOne(@Param() param) {
        return await this.userRepository.findById(param.id);
    }
    
    @Post()
    async create(@Body() body: CreateUserDto) {
        try {
            const usecase = await createUserUseCaseFactory();
            return await usecase.execute(body);
        } catch (error: any) {
            throw new HttpException('User exists', 409);
        }
    }

    @Put(':id')
    async update(@Body() body: UpdateUserDto, @Param('id', ParseIntPipe) id) {
        return await this.userRepository.update(id, body);
    }

    @Patch(':id')
    async updatePartial(@Body() body: UpdateUserDto, @Param('id', ParseIntPipe) id) {
        return await this.userRepository.update(id, body);
    }

    // @Delete(':id')
    // async delete(@Param('id', ParseIntPipe) id) {
    //     return ''
    // }

}
