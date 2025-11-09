import { Router } from 'express';
import { userController } from '../controllers/user.controller';
import { validateBody } from '../middlewares/validation.middleware';
import { createUserSchema, updateUserSchema } from '../dtos/user.dto';

const router = Router();

router.post('/', validateBody(createUserSchema), (req, res, next) => userController.create(req, res, next));
router.get('/', (req, res, next) => userController.list(req, res, next));
router.get('/:id', (req, res, next) => userController.getById(req, res, next));
router.put('/:id', validateBody(updateUserSchema), (req, res, next) => userController.update(req, res, next));
router.delete('/:id', (req, res, next) => userController.delete(req, res, next));

export default router;
