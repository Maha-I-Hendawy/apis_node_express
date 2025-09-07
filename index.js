const express = require("express");



app = express();

app.use(express.json());
app.use(express.urlencoded({extended: true}));


let users = [{name: "Kiki"}, {name: "Jiji"}]


app.get('/', (req, res) => {

	res.json(users);
});

app.post('/api/users', (req, res) => {

	user = req.body.name; 
	users.push({name: user});
	res.redirect('/');

	
});

app.get('/api/users/{:name}', (req, res) => {

	for(user of users){

		if(user.name == req.params.name){
			res.json(user);
		}
	}
})

app.put('/api/users/{:name}/update', (req, res) => {

	for(user of users){
		if (user.name == req.params.name){
			user.name = req.body.name;
			res.redirect('/')
		}
	}
});


app.delete('/api/users/{:name}/delete', (req, res) => {

	for(user of users){
		if(user.name == req.params.name){

			console.log(user);

		}
	}

});









app.listen(3000, () => {
	console.log("server is running on port 3000");
});