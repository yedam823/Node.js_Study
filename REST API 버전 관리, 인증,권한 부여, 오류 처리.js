```jsx
const http = require('http');

//API 버전별 핸들러 함수
const versionHandlers = {
	v1: {
		getUser: (req, res)=>{
			//사용자 정보 반환하는 로직
			const user = {
				name: 'natsuki',
				email: 'Seba702@gmail.com'
			};
			res.writeHead(200, {'Content-type': 'application/json'});
			res.end(JSON.stringify(user));
		}
	},
	v2: {
		getUser: (req, res)=.{
		//사용자 정보 반환 로직, v2는 정보가 추가됨
			const user = {
				name: 'shin',
				email: 'kamisama@gmail.com',
				age: 22
			};
			res.writeHead(200, {'Content-type': 'application/json'});
			res.end(JSON.stringify(user));
		}
	}
};

//인증 및 권한 부여 미들 웨어(요칭-응답 사이의 중간처리 코드)
const authenticateAndAuthorize = (req,res, next)=>{
	//간단한 토큰 기반 인증과 권한 부여 로직
	const {headers} = req;
	const authToken = headers.authorization;
	
	if(!authToken){
		res.writeHead(401, {'Content-Type': 'application/json'});
		res.end(JSON.stringify({error : 'Unautherized'}));
		return;
	}
	
	//토큰 검증하고 권한 확인하는 로직
	if(!hasPermission(authToken)){ //권한 없는 경우
		res.writeHead(403, {'Content-Type': 'application/json'});
		res.end(JSON.stringify({error: 'Forbidden'}));
		return;
	}
	
	//인증 및 권한 부여가 완료되면 다음으로
	next();
};

//오류처리 미들웨어
const errorHandler = (err, req, res, next) => {
	//오류 처리 로직
	console.error(err);
	
	res.wrireHead(500, {'Content-Type': 'application/json'});
	res.end(JSON.stringify({error: 'Internal Server Error'}));
};

//API 서버 생성
const server = http.createServer((req, res)=>{
	const version = extractVersionFromUrl(req.url); //버전 추출
	
	const handler = versionHandlers[version]; //해당 버전 핸들러 함수 호출
	if(!handler){
		res.writeHead(404, {'Content-Type': 'application/json'});
		res.end(JSON.stringify({error: 'Not Found'}));
		return;
	}
	
	authenticateAndAutherize(req, res, ()=>{ //인증 및 권한 부여 미들웨어 적용
		handler(req, res);
	});
});

server.on('error', errorHandler); //오류 처리 미들웨어 등록

server.listen(3000, 'localhost', ()=>{
	console.log('API 서버가 3000번 포트에서 실행중');
});

//url에서 버전 추출하는 함수
function extractVersionFromUrl(url){
	const match = url.match(/\/v(\d+)\//); //url에서 /v1/ 또는 /v2/ 등의 버전 추출
	return match ? match[1] : 'v1'; //기본값 v1
}

//권한 확인 함수
function hasPermission(authToken){
	return true; //토큰 검증하고 확인하는 로직, 토큰이 유효할때만 true 반환
}
```
