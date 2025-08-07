import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Put } from '@nestjs/common';
import { CreateUserDto } from './dtos/create-user.dto';
import { UpdateUserDto } from './dtos/update-user.dto';

@Controller('users')
export class UserController {    

    @Get()
    async findAll() {
        return {users: []};
    }

    @Get(':id')
    async findOne(@Param() param) {
        return {user: {}, param}
    }
    
    @Post()
    async create(@Body() body: CreateUserDto) {
        return { ...body };
    }

    @Put(':id')
    async update(@Body() body: UpdateUserDto, @Param('id', ParseIntPipe) id) {
        return {
            method: 'Put',
            body: body,
            params: id
        }
    }

    @Patch(':id')
    async updatePartial(@Body() body: UpdateUserDto, @Param('id', ParseIntPipe) id) {
        return {
            method: 'Patch',
            body: body,
            params: id
        }
    }

    @Delete(':id')
    async delete(@Param('id', ParseIntPipe) id) {
        return {
            method: 'Delete',
            id
        }
    }
}
