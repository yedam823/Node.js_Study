HTTP 모듈을 이용한 서버 구축

http.createServer() 메서드를 사용하여 서버 생성 후, 콜백함수 등록하여 요청과 응답 처리 가능

요청이 들어오면 요청객체와 응답객체를 통해 클라이언트와 상호작용 할수있음

서버의 포트 설정이나 호스트 지정, 에러처리 등의 추가적 설정도 필요

```jsx
const http = require('http');

//서버 생성
const server = http.createServer((req, res) =>{
	//요청 처리
	if(req.url === '/'){
		res.writeHead(200, {'Content-Type': 'text/plain'});
		res.end('hello, world!');
	} else if(req.url === '/about'){
		res.writeHead(200, {'Content-Type': 'text/plain'});
		res.end('About Page');
	}else{
		res.writeHead(404, {'Content-Type': 'text/plain'});
		res.end('Not Found');
	}
});

server.listen(3000, 'localhost', ()=>{
	console.log('Server is running on http://localhost:3000');
});
```

`http.server()` 메서드를 사용하여 콜백함수를 등록하고 서버가 요청을 받으면 응답객체인 res를 통해 클라이언트로 응답을 보냄 `res.writeHead()` 메서드로 응답의 상태코드와 헤더를 설정하고 `res.end()` 메서드로 응답의 본문 전송.

서버는 3000번 포트에서 실행되고 `server.listen()` 메서드를 사용하여 서버를 시작하고 메세지를 출력함

## HTTP모듈의 속성

1. `http.STATUS_CODES` : HTTP 상태 코드와 상태 메세지를 포함하는 객체

```jsx
const http = require('http');

console.log(http.STATUS_CODES[200]); // 200 OK
console.log(http.STATUS_CODES[404]); // 404 Not Found
```

1. `http.globalAgent` : 기본적으로 모든 HTTP요청에 사용되는 기본 에이전트. 에이전트 설정 변경 가능

```jsx
const http = require('http');

http.globalAgent.maxSockets = 10; // 최대 소켓 연결 수를 10개로 설정
```

1. `http.METHODS` : HTTP 요청 메소드를 나타내는 배열. 이를통해 지원되는 메소드 확인 가능

```jsx
const http = require('http');

console.log(http.METHODS); // [ 'GET', 'POST', 'PUT', 'DELETE', ... ]
```

1. `http.ClientRequest` : 클라이언트 HTTP 요청 클래스. 요청 생성하고 서버로 보낼 수 있음

```jsx
const http = require('http');

const options = {
	hostname: 'www.exple.com',
	port: 80,
	path: '/',
	method: 'GET'
};

const req = http.request(options, (res)=>{ //응답이 왔을 때 실행되는 콜백
	console.log(`STATUS: ${res.statusCode}`);
	console.log(`HEADERS: ${JSON.stringify(res.headers)}`);
	
	res.setEncodig('utf8');
	res.on('data', (chunk)=>{ //응답 본문 데이터 조각이 들어올 때 실행되는 콜백
		console.log(`BODY: ${chunk}`);
	});
});

req.on('error', (e)=>{ //에러가 발생했을 때 실행되는 콜백
	console.error('요청에 관한 문제: ${e.message}');
});

req.end();
```

1. `http.ServerResponse` : 서버 http 응답 클래스. 서버에서 클라이언트에게 응답 보낼 수 있음

```jsx
const http = require('http');

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.end('Hello, World!');
});

server.listen(3000, '127.0.0.1', () => {
  console.log('Server running at http://127.0.0.1:3000/');
});
```

1. `http.IncomingMessage` : 클라이언트→서버 요청메세지, 서버→클라이언트 응답메세지 나타냄

```jsx
const http = require('http');

const server = http.createServer((req, res)=>{
	console.log(req.method); // HTTP 요청 메소드(GET, POST 등)
	console.log(req.url); // 요청 url
	console.log(req.header); //요청 헤더
	console.log(req.statusCode); //응답 상태 코드
	console.log(req.statusMessage); //응답 상태 메세지
}); //클라이언트가 보낸 메세지를 서버가 콘솔 창에 띄워서 읽음

server.listen(3000, '127.0.0.1', ()=>{
	console.log('server running at http://127.0.0.1:3000');
});
```

1. `http.Server`: 서버를 생성하기 위한 클래스

```jsx
const http = require('http');

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain'); //응답의 타입을 텍스트로 지정
  res.end('Hello, World!'); //본문에 메세지 전송
});

server.listen(3000, '127.0.0.1', () => {
  console.log('Server running at http://127.0.0.1:3000/');
});
```

---

### 자주 쓰이는 메소드

1. `http.createServer()`: HTTP 서버를 생성하는 메소드. 서버를 생성하고 클라이언트의 요청을 처리함
2. `http.request()`: HTTP 요청을 생성하는 메소드. 클라이언트가 서버로 HTTP 요청을 보낼 수 있음
3. `http.get()`: HTTP GET 요청을 생성하는 메소드. 간단하게 GET 요청을 보낼 수 있음
4. `http.createServer()`  +  `request` : 서버에서 클라이언트의 HTTP 요청을 처리하기 위한 이벤트
5. `http.createServer()` + `listening` : 서버가 리스닝 상태에 들어갔을 때 발생하는 이벤트
6. `http.IncomingMessage`: HTTP 요청에 대한 정보를 담고 있는 객체
7. `http.ServerResponse`: HTTP 응답을 처리하는 객체
8. `http.METHODS`: HTTP 메소드의 배열을 반환. 지원되는 HTTP 메소드를 확인할 수 있음
9. `http.STATUS_CODES`: HTTP 상태 코드와 해당하는 상태 메시지를 담고 있는 객체
10. `http.Agent`: HTTP 요청을 관리하는 에이전트 객체
11. `http.globalAgent`: 전역적으로 사용되는 기본 HTTP 에이전트 객체
12. `http.createServer()` + `close` 이벤트: 서버가 종료되었을 때 발생하는 이벤트
13. `http.createServer()` +`checkContinue` : 클라이언트가 지속적인 요청을 보낼 때 발생하는 이벤트
14. `http.createServer()` + `connect` : 클라이언트가 CONNECT 메소드로 요청을 보낼 때 생기는 이벤트
15. `http.createServer()` + `upgrade` : 클라이언트가 업그레이드 요청을 보낼 때 발생하는 이벤트
16. `http.get()` +`error` 이벤트: GET 요청 중에 오류가 발생했을 때 발생하는 이벤트
17. `http.IncomingMessage` + `headers` : 수신된 HTTP 요청 헤더 정보를 담고 있는 속성
18. `http.IncomingMessage` + `url` : 수신된 HTTP 요청의 URL 정보를 담고 있는 속성
19. `http.ServerResponse` + `writeHead()` : HTTP 응답의 상태 코드와 헤더를 설정하는 메소드
20. `http.ServerResponse` + `end()` 메소드: HTTP 응답을 종료하는 메소드