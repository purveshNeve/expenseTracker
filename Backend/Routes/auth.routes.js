import express from 'express'
import { signup, login, changePassword } from '../Controllers/auth.controller.js'
import { validateSignup, validateLogin, validatePasswordChange } from '../MiddleWares/auth.middleware.js'

const router = express.Router()

router.post('/signup', validateSignup, signup)
router.post('/login', validateLogin, login)
router.post('/change-password', validatePasswordChange, changePassword)

export default router
 