const express = require('express');
const app = express();
const port = 3000;

//데이터베이스 대신 간단한 배열을 사용해 예시 데이터 생성
const users = [
	{id: 20, name = 'natsuki'},
	{id: 22, name = 'shin},
];


//모든 사용자 정보 반환
app.get('/users', (req,res)=>{ // /users 엔드포인트는 모든 사용자 정보 반환
	res.json(users);
});

//특정 사용자 정보 반환
app.get('/users/:id', (req,res)=>{ // /users/:id 엔드포인트는 특정 사용자 정보 반환
	const userId = parseInt(req.params.id);
	const user = users.find(user => user.id === userId);
	
	if(user){
		res.json(user);
	} else{
		res.status(404).json({error: 'User not found'});
	}
	
	//새로운 사용자 생성
	app.post('/users', (req,res)=>{ // /users + post 는 새로운 사용자 생성
		const newUser = {id: 14, name: req.body.name};
		users.push(newUser);
		res.status(201).json(newUser);
	});
	
	//사용자 정보 업데이트
	app.put('/users/:id', (req,res)=>{ // /users/:id + put 는 해당 사용자 업데이트
		const userId = parseInt(req.paprms.id);
		const user = uers.find(user => user.id === userId);
		
		if(user){
			user.name = req.body.name;
			res.json(user);
		}else{
			res.status(404).json({error: 'User not found'});
		}
	});
	
	//특정 사용자 삭제
	app.delete('/users/:id', (req, res)=>{ // /users/:id + delete 는 해당 사용자 삭제
		const userId = parseInt(req.paprms.id);
		const userIndex = users.findIndex(user=> user.id === userId);
		
		if(userIndex !== -1){
			users.splice(userIndex, 1);
			res.sendStatus(204);
		}else{
			res.status(404).json({error: 'User not found'});
		}
	});
	
	app.listen(port, ()=>{
		console.log(`Server if running on http://localhost:${port}`);
	});
});
