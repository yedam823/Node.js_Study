## 비동기 프로그래밍

대기 시간이 필요한 작업을 효율적을 처리하기 위한 프로그래밍 방식.

동기는 순차적이라서 하나가 끝나야 다음껄 실행하는데 좀 비효율적;; 그래서 동시에 가능한 비동기 사용

이 비동기 처리를 가능하게 하는 주요 요소는 이벤트 루프와 콜백 함수

이벤트 루프: 비동기 작업의 완료를 감지하고 처리하는 역할. 작업을 대기열에 추가하고 이벤트가 발생하면 해당 작업을 실행함

콜백함수: 비동기 작업이 완료되었을때 호출되는 함수, 비동기 작업의 결과를 처리하거나 다음 작업 수행 가능

보통 네트워크 요청, 파일 시스템 접근, 데이터 베이스 쿼리 등의 작업에서 good

```jsx
//비동기적으로 숫자를 더하는 함수
function addNumbersAsync(a, b, callback){
	setTimeout(() => { //1초 뒤에 덧셈 결과를 생성
		const result = a+b;
		callback(result);
	}, 1000);
}

//비동기 작업의 결과를 처리하는 콜백 함수
function handleResult(result){
	console.log('덧셈 결과: ${result}');
}

//비동기 작업 수행
console.log('비동기 작업 시작');
addNumberAsyc(5, 3, handleResult);
console.log('비동기 작업 종료');
```

## 콜백 함수의 이해와 활용

비동기 작업이 완료되었을 때 호출되는 함수

보통 비동기 작업을 하는 함수의 인자로 전달됨

익명 함수로 정의될 수도 있고, 선언된 함수를 직접 전달할 수도 있음

데이터베이스 조회 작업이 완료 되었을 때, 파일을 읽거나 쓰는 작업이 완료되었을 때 수행good

주의할 점: 예외처리를 해줘야 함

```jsx
//비동기 작업을 수행하는 함수
function asyncTask(callback){
	setTimeout(()=>{
		const result = '비동기 작업 완료';
		callback(result);
	}, 1000);
}

//비동기 작업의 결과를 처리하는 콜백 함수
function handleResult(result){
	console.log(result);
}

//비동기 작업 수행
asyncTask(handleResult);
```

## 콜백 지옥과 콜백 헬 방지 방법

콜백 지옥: 콜백함수를 중첩하여 사용할 때 코드가 복잡해지고 가독성이 저하되는 현상

방법

1. 콜백 헬을 피하기 위해 콜백 함수를 외부로 분리

```jsx
//비동기 작업 수행하는 함수
function asyncTask(callback){
	setTimeout(()=>{
		const result = '비동기 작업 완료';
		callback(result);
	}, 1000);
}
//결과를 처리하는 함수
function handleResult(result){
	console.log(result);
}
//콜백 함수를 외부로 분리하여 사용
asyncTask(handleResult);
```

1. 프로미스(Promise)를 활용. 프로미스는 비동기 작업의 성공 또는 실패를 나타내는 객체로, 콜백 함수 대신 `then()`과 `catch()` 메서드를 활용하여 비동기 작업 처리.

```jsx
//비동기 작업을 수행하는 함수(프로미스 반환)
function asyncTask(){
	return new Promise((resolve, reject)=>{
		setTimeout(()=>{
			const result = '비동기 작업 완료';
			resolve(result);
		}, 1000);
	});
}

//비동기 작업 처리
asyncTask()
	.then((result)=>{
		console.log(result);
	});
	.catch((error)=>{
		console.log(error);
	});
```

1. async/await 문법 사용, 비동기→동기처럼 쓸수있게 하는 문법. `async`로 비동기 함수 선언, `await`으로 비동기 작업 결과 기다림

```jsx
//비동기 작업을 수행하는 함수(프로미스 반환)
function asyncTask(){
	return new Promise(()=>{
		setTimeout(()=>{
			const result = '비동기 작업 완료';
			resolve(result);
		},1000);
	});
}

// 비동기 작업 처리
async function handleAsyneTask(){
	try{
		const result = await asyncTask();
		console.log(result);
	} catch(error){
		console.log(error);
	}
}

handleAsyneTask();
```
