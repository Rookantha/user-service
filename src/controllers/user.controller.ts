import { Request, Response, NextFunction } from 'express';
import { userService } from '../services/user.service';
import { CreateUserDTO, UpdateUserDTO } from '../dtos/user.dto';

export class UserController {
    async create(req: Request, res: Response, next: NextFunction) {
        try {
            const payload = req.body as CreateUserDTO;
            const user = await userService.createUser(payload);
            return res.status(201).json(user);
        } catch (err) { next(err); }
    }

    async getById(req: Request, res: Response, next: NextFunction) {
        try {
            const id = Number(req.params.id);
            const user = await userService.getUserById(id);
            return res.json(user);
        } catch (err) { next(err); }
    }

    async list(req: Request, res: Response, next: NextFunction) {
        try {
            const skip = Number(req.query.skip || 0);
            const take = Math.min(Number(req.query.take || 10), 100);
            const users = await userService.listUsers(skip, take);
            return res.json(users);
        } catch (err) { next(err); }
    }

    async update(req: Request, res: Response, next: NextFunction) {
        try {
            const id = Number(req.params.id);
            const payload = req.body as UpdateUserDTO;
            const updated = await userService.updateUser(id, payload);
            return res.json(updated);
        } catch (err) { next(err); }
    }

    async delete(req: Request, res: Response, next: NextFunction) {
        try {
            const id = Number(req.params.id);
            await userService.deleteUser(id);
            return res.status(204).send();
        } catch (err) { next(err); }
    }
}

export const userController = new UserController();
