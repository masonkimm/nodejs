// ============================================
// common js system
// 1. module.exports
// 2. require()
// ============================================

const generateRandomNumber = require('./utils').generateRandomNumber

console.log('Random Number:', generateRandomNumber())
console.log(`Random Number ${generateRandomNumber()}`)

const celciusToFahrenheit = require('./utils').celciusToFahrenheit

console.log('25 Celsius to Fahrenheit:', celciusToFahrenheit(25))
console.log('0 Celsius to Fahrenheit:', celciusToFahrenheit(0))

// ============================================
// ES6 module system
// ** need to change package.json "type": "module"
// - export / export default
// -- (export ==> import { ... } from '...')
// -- (export default ==> import ... from '...')

// ============================================

import { getPosts } from './postController.js';

console.log(getPosts());