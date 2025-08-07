import { UpdateUserDto } from "../../dtos/update-user.dto";
import { User } from "../entities/user.entity";

export interface IUserRepository {
    findAll(): Promise<User[]>;
    findById(id: string): Promise<User | null>;
    create(user: User): Promise<User>;
    update(id: string, user: UpdateUserDto): Promise<User>; 
}