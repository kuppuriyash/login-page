const express=require('express');
const app=express();
const morgan=require('morgan')
const dbConnection=require('./config/db')
const userModel=require('./models/user')


app.set('view engine','ejs');

app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static('public'));


app.get('/',(req,res)=>{
    res.render('index');
})
app.get('/about',(req,res)=>{
    res.send("about the page");
})

app.get('/register',(req,res,next)=>{
    res.render('register')
})
app.post('/register', async (req,res,next)=>{
    const {username,email,password}=req.body;
   const newUser= await userModel.create({
        username:username,
        email:email,
        password:password
    })
    res.send(newUser);
})
app.get('/userdata',(req,res,next)=>{
    userModel.find().then((users)=>{
        res.send(users)
    })
    // userModel.findOne({
    //     username:"yaswanth"
    // }).then((user)=>{
    //     console.log(user);
    //     res.send(user)
    // })
})

app.get('/updateuser',async (req,res,next)=>{
    await       userModel.findOneAndUpdate({
        username:"yaswanth"
    },{
        password:"boombommm"
    })
    console.log("password updates");
    res.send("password updated")
})

app.get('/deleteuser',async (req,res,next)=>{
    await userModel.findOneAndDelete({
        username:"yaswanth"
    })
    res.send("user deleted")
    res.send(user)
})


app.listen(3000);