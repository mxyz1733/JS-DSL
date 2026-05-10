/**
 * 从函数中提取参数名列表
 * 
 * @param {Function} func - 要提取参数名的函数
 * @returns {string[]} - 函数参数名组成的数组
 * @example
 * function add(a, b) { return a + b }
 * extractFunctionParamNames(add) // ['a', 'b']
 */
function extractFunctionParamNames(func) {
    const funcCode = func.toString()
    let startPos = -1
    let depth = 0
    
    for (let i = 0; i < funcCode.length; i++) {
        if (funcCode[i] === '(') {
            depth++
            if (depth === 1 && startPos === -1) {
                startPos = i + 1
            }
        } else if (funcCode[i] === ')') {
            depth--
            if (depth === 0 && startPos !== -1) {
                const params = funcCode.substring(startPos, i).split(',')
                return params.map(param => param.trim())
            }
        }
    }
    return []
}

/**
 * 根据对象属性自动注入参数并调用函数
 * 
 * @param {Object} obj - 包含参数值的对象
 * @param {Function} func - 要调用的函数
 * @returns {*} - 函数执行的返回值
 * @example
 * const obj = { a: 1, b: 2 }
 * callWithObjectProperties(obj, (a, b) => a + b) // 3
 */
function callWithObjectProperties(obj, func) {
    const paramNames = extractFunctionParamNames(func)
    const params = paramNames.map(paramName => obj[paramName])
    return func(...params)
}

export { extractFunctionParamNames, callWithObjectProperties }