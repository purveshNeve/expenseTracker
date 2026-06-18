import app from './app.js'
console.log('app has use', typeof app.use)
console.log('app has route', typeof app.route)
console.log('app router property exists', app.router !== undefined)
console.log('app _router exists', app._router !== undefined)
console.log('app _router', app._router)
console.log('app stack keys', Object.getOwnPropertyNames(app).filter(k => k.includes('router') || k.includes('stack')))
if (app._router) {
  console.log('router stack size', app._router.stack.length)
  app._router.stack.forEach((layer, i) => {
    if (layer.route) {
      console.log(i, 'route', layer.route.path, Object.keys(layer.route.methods), layer.route.stack.map(fn => fn.name))
    } else {
      console.log(i, 'middleware', layer.name, layer.regexp && layer.regexp.toString())
    }
  })
}
