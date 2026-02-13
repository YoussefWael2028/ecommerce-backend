import { Router } from 'express';
import { registerUser, loginUser, getUserProfile } from './user.service.js';
import { auth } from '../../middleware/auth.middleware.js';

const userRouter = Router();

userRouter.post('/register', registerUser);
userRouter.post('/login', loginUser);
userRouter.get('/profile', auth, getUserProfile);

export default userRouter;
