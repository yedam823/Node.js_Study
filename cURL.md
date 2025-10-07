### cURL을 사용한 API 테스트

## cURL 

명령줄 인터페이스를 통해 HTTP 요청을 보내고 응답 받을 수 있는 도구

`-i`  : 응답의 헤더 정보 확인 가능

`-X`  : 요청 메소드를 지정

`-H`  : 요청 헤더 설정

`-d`  : 요청 데이터 전송

이걸 이용해서 API 동작 확인하고 디버깅할 수 있음

> GET 요청 보내기
> 

```jsx
curl -i http://localhost:3000/api/users
```

-i 를 사용하여 응답 헤더를 포함한 전체 응답을 출력함. [`http://localhost:3000/api/users`](http://localhost:3000/api/users) 는 API 엔드포인트의 주소임. 이 명령 실행하면 해당 엔드포인트로 GET 요청 전송되고 응답 출력

> POST 요청 보내기
> 

```jsx
curl -i -X POST -H "Content-Type: application/json" -d '{"name": "Natsuki", "password": "sabashin702!"}' http://localhost:3000/api/users
```

-X POST 옵션을 지정해 POST 요청을 보냄. -H 옵션으로 요청 헤더를 설정한 뒤, -d 옵션으로 JSON 형식의

요청 데이터 전송. 이렇게 하면 엔드포인트로 POST 요청 전송되고 응답 출력됨

> PUT 요청 보내기
> 

```jsx
curl -i -X PUT -H "Content-Type: application/json" -d '{"name": "Natsuki", "password": "sabashin702!"}' http://localhost:3000/api/users
```

-X 옵션으로 PUT 요청 보냄. 응답 출력! 위랑 똑같음

> DELETE 요청 보내기
> 

```jsx
curl -i -X DELETE http://localhost:3000/api/users
```

-X 옵션으로 DELETE 요청보냄. 나중에 api 체크할때 유용하겟당히히
