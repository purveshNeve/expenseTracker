import app from './app.js'
console.log('app type', typeof app)
console.log('app keys', Object.keys(app))
console.log('app has _router', app._router !== undefined)
console.log('router', app._router)
