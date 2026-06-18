import app from './app.js'
console.log('router type', typeof app.router)
console.log('router stack length', app.router?.stack?.length)
app.router?.stack?.forEach((layer, i) => {
  if (layer.route) {
    console.log(i, 'route', layer.route.path, Object.keys(layer.route.methods), layer.route.stack.map((fn) => ({ name: fn.name, length: fn.length })))
  } else {
    console.log(i, 'middleware', layer.name, layer.regexp?.toString())
  }
})
