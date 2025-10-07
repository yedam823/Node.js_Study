Common 모듈 시스템

모듈을 효율적으로 정의하고 사용하기 위한 방법

### 1. 모듈의 정의

코드를 모듈화하여 재사용 가능하기 쉬운 구조로 구성 가능

module.exports 객체를 사용하여 수행됨

```jsx
function greet(name) {
   console.log(`Hello, ${name}!`);
}

module.exports = greet; // 함수 내보내기

const person = {
   name: "John",
   age: 30,
};

module.exports = person; // 객체 내보내기
```

- 파일 단위로 정의됨. 각 파일은 개별적인 모듈로 취급됨
- `module.exports` 객체를 사용하여 모듈에서 외부로 내보낼 함수, 객체, 변수 등을 정의
- module.exports에 할당된 값은 해당 모듈을 가져오는 코드에서 사용가능

### 모듈의 가져오기

- `require()` 함수를 사용하여 가져올 수 있음
- 가져오고자 하는 모듈의 파일 경로를 require() 함수의 인자로 전달
- require()함수는 가져온 모듈에서 module.exports에 할당된 값을 반환함

```jsx
const greet = require("./greet");
```

### 3. 모듈의 사용

- 가져온 모듈의 함수, 객체, 변수 등을 사용 가능
- 가져온 모듈의 내보낸 항목을 참조하기 위해 변수에 할당하거나 직접 사용할 수 있음

```jsx
const greet = require("./greet");

greet("AI"); //가져온 모듈을 호출해 인자 전달

const person = require("./person");

console.log(person.name); // "John"
console.log(person.age); // 30        가져온 모듈의 내보낸 항목을 변수 할당하여 사용
```

1. **모듈의 내보내기**
- module.exports 객체에 값을 할당하여 해당 모듈에서 외부로 내보낼 수 있음
- 할당하는 값은 함수, 객체, 변수 등 어떤 유형이든 될 수 있음
1. **모듈의 재사용**
- 같은 모듈을 여러 곳에 가져와 사용 가능
- 한번 가져온 모듈은 캐싱되어 다음 가져올 때 캐시된 모듈 사용하므로 중복 피할 수 있음
    
    ```jsx
    //math.js
    module.exports = {
      add: (a, b) => a + b,
    };
    
    //counter.js 상태 관리 모듈
    module.exports = {
      increase: () => ++count,
      getCount: () => count,
    };
    
    //app.js 프로그램이 실제로 실행되는 시작점
    const math = require("./math");
    const counter = require("./counter");
    
    console.log(math.add(2, 3));  // 기능 사용
    counter.increase();           // 상태 변경
    console.log(counter.getCount());
    ```
