import * as authMiddleware from './MiddleWares/auth.middleware.js'
import authRoutes from './Routes/auth.routes.js'
console.log('validateSignup type', typeof authMiddleware.validateSignup, 'length', authMiddleware.validateSignup.length)
console.log('validateLogin type', typeof authMiddleware.validateLogin, 'length', authMiddleware.validateLogin.length)
console.log('validatePasswordChange type', typeof authMiddleware.validatePasswordChange, 'length', authMiddleware.validatePasswordChange.length)
console.log('authRoutes type', typeof authRoutes)
if (authRoutes && authRoutes.stack) {
  authRoutes.stack.forEach((layer,i) => {
    if (layer.route) {
      console.log('route', layer.route.path, Object.keys(layer.route.methods))
      layer.route.stack.forEach((l,j) => console.log('  handler', j, l.handle.name, 'len', l.handle.length))
    }
  })
} else {
  console.log('authRoutes has no stack', authRoutes)
}
