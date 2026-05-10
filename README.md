
# JSDSL - JavaScript Domain-Specific Language Utility

## 项目概述

JSDSL 是一个轻量级的 JavaScript 工具库，提供函数参数名提取和对象属性自动注入调用功能。通过该工具，可以实现基于参数名的自动依赖注入，简化函数调用方式。

## 核心功能

### 1. extractFunctionParamNames

从函数中提取参数名列表，支持多种函数定义方式：
- 函数声明
- 函数表达式
- 箭头函数
- 命名函数表达式
- Function 构造函数
- 对象方法

### 2. callWithObjectProperties

根据对象属性自动注入参数并调用函数，实现参数名与对象属性的自动匹配。

## 项目结构

```
JSDSL/
├── src/
│   └── dsl-functions.js    # 核心实现
├── test/
│   └── dsl-functions.test.js # 测试用例
└── README.md               # 项目文档
```

## 安装与使用

### 运行测试

```bash
node test/dsl-functions.test.js
```

### 模块导入

```javascript
import { extractFunctionParamNames, callWithObjectProperties } from './src/dsl-functions.js'
```

## API 文档

### extractFunctionParamNames(func)

从函数中提取参数名列表

参数：
- `func` {Function} - 要提取参数名的函数

返回值：
- `string[]` - 函数参数名组成的数组

示例：
```javascript
function add(a, b) { return a + b }
extractFunctionParamNames(add) // ['a', 'b']

const mul = (x, y) => x * y
extractFunctionParamNames(mul) // ['x', 'y']
```

### callWithObjectProperties(obj, func)

根据对象属性自动注入参数并调用函数

参数：
- `obj` {Object} - 包含参数值的对象
- `func` {Function} - 要调用的函数

返回值：
- `*` - 函数执行的返回值

示例：
```javascript
const obj = { a: 1, b: 2 }
callWithObjectProperties(obj, (a, b) => a + b) // 3
callWithObjectProperties(obj, (a, b) => a * b) // 2
```

## 使用示例

### 基本用法

```javascript
// 定义对象
const user = {
    firstName: 'John',
    lastName: 'Doe',
    age: 30
}

// 定义函数
const greet = (firstName, lastName) => {
    return `Hello, ${firstName} ${lastName}!`
}

// 使用自动注入调用
callWithObjectProperties(user, greet) // 'Hello, John Doe!'
```

### 复杂函数体

```javascript
const config = {
    width: 100,
    height: 200,
    depth: 50
}

const calculateVolume = (width, height, depth) => {
    const area = width * height
    return area * depth
}

callWithObjectProperties(config, calculateVolume) // 1000000
```

### 箭头函数支持

```javascript
const data = { a: 3, b: 4 }

callWithObjectProperties(data, (a, b) => {
    console.log(a * a + b * b) // 25
    return Math.sqrt(a * a + b * b)
}) // 5
```

## 支持的函数类型

| 函数类型 | 示例 | 支持情况 |
|---------|------|---------|
| 函数声明 | `function add(a, b) {}` | ✓ |
| 函数表达式 | `const add = function(a, b) {}` | ✓ |
| 箭头函数 | `const add = (a, b) => a + b` | ✓ |
| 命名函数表达式 | `const add = function sum(a, b) {}` | ✓ |
| Function 构造函数 | `new Function('a', 'b', 'return a + b')` | ✓ |
| 对象方法 | `{ add(a, b) {} }` | ✓ |

## 技术实现

### 参数提取算法

采用括号深度匹配算法，正确处理函数体内包含括号的情况：

1. 遍历函数代码字符串
2. 使用深度计数器跟踪括号嵌套
3. 只提取第一个完整的括号对（函数参数列表）
4. 支持嵌套括号的正确匹配

### 核心代码逻辑

```javascript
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
```

## 注意事项

1. 参数名必须与对象属性名完全匹配（区分大小写）
2. 如果对象缺少函数所需的参数，对应参数将为 undefined
3. 不支持解构参数和默认参数的复杂情况
4. 函数体内的括号会被正确处理，不会干扰参数提取

## 应用场景

1. **依赖注入**：根据配置对象自动注入依赖
2. **配置驱动**：从配置对象中提取参数执行函数
3. **表单处理**：自动从表单数据对象提取字段
4. **测试数据**：从测试数据对象自动注入测试参数

## 版本历史

- v1.0.0 - 初始版本，支持基本的参数提取和函数调用
- v1.1.0 - 修复箭头函数体内括号导致的参数提取错误

## 许可证

MIT License
