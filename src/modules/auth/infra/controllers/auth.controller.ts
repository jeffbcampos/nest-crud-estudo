import { Body, Controller, Post } from '@nestjs/common';
import { authUseCaseFactory } from '../../application/factories/auth.usecase.factory';

@Controller('auth')
export class AuthController {

    @Post('/login')
    async login(@Body() body: any) {
        const { email, password } = body;

        const usecase = authUseCaseFactory();
        const result = await usecase.execute({ email, password });
        return result;
    }
}
