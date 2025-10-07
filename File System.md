## 파일 읽기와 쓰기

> 파일 읽기
> 

`fs.readFile` 함수 사용, 비동기적으로 파일을 읽어와서 콜백 함수 호출

```jsx
const fs = require('fs');

fs.readfile('파일 경로', '인코딩', (err, data) => { //인코딩: 사람 문자->컴퓨터 데이터
	if(err){
		console.error('파일 읽기 실패: ', err);
		return;
	}
	
	console.log('파일 내용: ', data);
});
```

> 파일 쓰기
> 

`fs.writeFile` 함수 사용, 비동기적으로 파일에 내용을 씀

```jsx
const fs = require('fs');

fs.writeFile('파일 경로', content, '인코딩', (err)=>{ //content는 파일에 쓸 내용임
	if(err){
		console.error('파일 쓰기 실패: ', err); //예외처리 항상 하기
		return;
	} // 콜백함수
	
	console.log('파일 쓰기 완료');
});
```

## 폴더 생성과 삭제

`fs` 모듈 사용

> 폴더 생성
> 

`fs.mkdir` 함수 사용, 비동기적으로 폴더 생성함

```jsx
const fs = require('fs');

fs.mkdir('폴더 경로', (err)=>{
	if(err){
		console.error('폴더 생성 실패: ', err);
		return;
	}
	
	console.log('폴더 생성 완료');
});
```

> 폴더  삭제
> 

`fs.rmdir` 함수 사용, 비동기적으로 폴더를 삭제함

```jsx
const fs = require('fs');

fs.rmdir('폴더 경로', (err)=>{
	if(err){
		console.error('폴더 삭제 실패: ', err);
		return;
	}
	
	console.log('폴더 삭제 성공');
});
```
