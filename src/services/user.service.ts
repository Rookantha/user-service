// src/services/user.service.ts
import { userRepository } from '../repositories/user.repository';
import { CreateUserDTO, UpdateUserDTO } from '../dtos/user.dto';
import { Prisma } from '@prisma/client';

export class UserService {
    async createUser(input: CreateUserDTO) {
        // business rules:
        // 1. prevent duplicate emails.
        const existing = await userRepository.findByEmail(input.email);
        if (existing) {
            const e: any = new Error('Email already exists');
            e.status = 409;
            throw e;
        }
        return userRepository.create(input);
    }

    async getUserById(id: number) {
        const user = await userRepository.findById(id);
        if (!user) {
            const e: any = new Error('User not found');
            e.status = 404;
            throw e;
        }
        return user;
    }

    async updateUser(id: number, data: UpdateUserDTO) {
        try {
            return await userRepository.update(id, data);
        } catch (err: any) {
            // catch prisma not found error
            if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2025') {
                const e: any = new Error('User not found');
                e.status = 404;
                throw e;
            }
            throw err;
        }
    }

    async listUsers(skip = 0, take = 10) {
        return userRepository.listAll({ skip, take });
    }

    async deleteUser(id: number) {
        try {
            return await userRepository.delete(id);
        } catch (err: any) {
            if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2025') {
                const e: any = new Error('User not found');
                e.status = 404;
                throw e;
            }
            throw err;
        }
    }
}

export const userService = new UserService();
