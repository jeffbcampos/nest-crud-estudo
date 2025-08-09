import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from 'src/guards/jwt.strategy';
import { AuthController } from './infra/controllers/auth.controller';

@Module({
    imports: [
        PassportModule,
        JwtModule.register({
            secret: process.env.SECRET,
            signOptions: { expiresIn: '1h' }
        })
    ],
    providers: [JwtStrategy],
    exports: [JwtModule, PassportModule],
    controllers: [AuthController]
})
export class AuthModule {}
