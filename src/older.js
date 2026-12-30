// Small stand-ins so the demo also opens on older phones (iOS 14, Android browsers from 2021). Imported first.
const at = function (i) { i = Math.trunc(i) || 0; return this[i < 0 ? this.length + i : i] }
const add = (on, name, value) => { if (!on[name]) Object.defineProperty(on, name, { value, configurable: true, writable: true }) }
add(Array.prototype, 'at', at)
add(String.prototype, 'at', at)
add(Array.prototype, 'findLast', function (f, self) { for (let i = this.length - 1; i >= 0; i--) if (f.call(self, this[i], i, this)) return this[i] })
add(Object, 'hasOwn', (o, k) => Object.prototype.hasOwnProperty.call(o, k))
