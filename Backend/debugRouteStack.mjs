import app from './app.js'
console.log('stack len', app._router.stack.length)
app._router.stack.forEach((layer, i) => {
  if (layer.route) {
    console.log(i, 'route', layer.route.path, Object.keys(layer.route.methods))
    layer.route.stack.forEach((l) => console.log('  handler', l.name, l.method))
  } else {
    console.log(i, 'mw', layer.name, layer.regexp && layer.regexp.toString())
  }
})
