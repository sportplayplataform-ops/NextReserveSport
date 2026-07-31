import { setConsoleFunction } from 'three'

const CLOCK_DEPRECATION_MESSAGE =
  'THREE.Clock: This module has been deprecated. Please use THREE.Timer instead.'

setConsoleFunction((type, message, ...params) => {
  if (type === 'warn' && message === CLOCK_DEPRECATION_MESSAGE) return
  console[type](message, ...params)
})
