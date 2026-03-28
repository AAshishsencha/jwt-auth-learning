


 

// const express = require('express');
// const cookieParser = require('cookie-parser');

// const app = express();
// app.use(cookieParser())

// app.get('/' , (req,res) => {
// res.cookie('name','Aashish',{
//  maxAge: 1000 * 60 * 60,
//     httpOnly: true
// });


//     res.send('Done');
    
// });

// app.get('/read', (req, res) => {
//   res.send(req.cookies);
// });



// app.listen(3000);


//setting -> JWT   JSON web Token

const express = require('express');
const app  = express();

const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

app.get('/' , (req,res) => {
   let token =  jwt.sign({email:"sencha@gmail.com"} , "webtoken");
    res.cookie("token" , token);
    console.log(token);
    
res .send("done")
})

app.listen(3000);

