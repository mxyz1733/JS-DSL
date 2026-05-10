import { extractFunctionParamNames, callWithObjectProperties } from '../src/dsl-functions.js'

const add = function (a, b) {
    return a + b
}

const sub = (a, b) => {
    return a - b
}

const mul = (a, b) => a * b

const div = new Function('a', 'b', 'return a / b')

const pow = function power(a, b) {
    return a ** b
}

const obj = {
    a: 1,
    b: 3,
    add,
    sub,
    mul,
    div,
    pow,
}

console.log('========== 测试 extractFunctionParamNames ==========')
console.log('函数声明:', extractFunctionParamNames(function test(a, b) {}))
console.log('函数表达式:', extractFunctionParamNames(add))
console.log('箭头函数:', extractFunctionParamNames(sub))
console.log('箭头函数(简写):', extractFunctionParamNames(mul))
console.log('Function构造:', extractFunctionParamNames(div))
console.log('命名函数表达式:', extractFunctionParamNames(pow))
console.log('对象方法:', extractFunctionParamNames(obj.add))

console.log('\n========== 测试 callWithObjectProperties ==========')
console.log('add(1, 3):', callWithObjectProperties(obj, add))
console.log('sub(1, 3):', callWithObjectProperties(obj, sub))
console.log('mul(1, 3):', callWithObjectProperties(obj, mul))
console.log('div(1, 3):', callWithObjectProperties(obj, div))
console.log('pow(1, 3):', callWithObjectProperties(obj, pow))

console.log('\n========== 测试复杂函数体 ==========')
const result = callWithObjectProperties(obj, (a, b) => {
    console.log('a*a + b*b:', a * a + b * b)
    console.log('a*a*a, b*b*b:', a * a * a, b * b * b)
    return 3
})
console.log('返回值:', result)

console.log('\n========== 所有测试完成 ==========')