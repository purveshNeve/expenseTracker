import app from './app.js'
app.router.stack.forEach((layer, i) => {
  console.log('layer', i, 'name', layer.name, 'regexp', layer.regexp && layer.regexp.toString())
  if (layer.handle && layer.handle.stack) {
    console.log('  nested stack length', layer.handle.stack.length)
    layer.handle.stack.forEach((inner, j) => {
      console.log('   inner', j, inner.name, inner.route ? inner.route.path : inner.regexp && inner.regexp.toString())
      if (inner.route) {
        console.log('    methods', Object.keys(inner.route.methods), 'handlers', inner.route.stack.map(h=>({name:h.name,length:h.handle.length})))
      }
    })
  }
})
