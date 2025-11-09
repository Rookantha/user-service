import prisma from '../utils/prisma.client';
import { CreateUserDTO, UpdateUserDTO } from '../dtos/user.dto';

export class UserRepository {
  async create(data: CreateUserDTO) {
    return prisma.user.create({ data });
  }

  async findById(id: number) {
    return prisma.user.findUnique({ where: { id } });
  }

  async findByEmail(email: string) {
    return prisma.user.findUnique({ where: { email } });
  }

  async update(id: number, data: UpdateUserDTO) {
    return prisma.user.update({
      where: { id },
      data,
    });
  }

  async listAll({ skip = 0, take = 10 } = {}) {
    return prisma.user.findMany({
      skip,
      take,
      orderBy: { createdAt: 'desc' },
    });
  }

  async delete(id: number) {
    return prisma.user.delete({ where: { id } });
  }
}

export const userRepository = new UserRepository();
