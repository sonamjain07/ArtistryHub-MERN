import { Router } from "express";


const router = Router();

import {signup, Login , Logout} from '../controllers/userController.js';


router.post('/signup', signup);
router.post('/login', Login);
router.post('/logout', Logout);



export default router;