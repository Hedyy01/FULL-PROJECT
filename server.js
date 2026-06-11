
const express=require('express');
const cors=require('cors');
const bodyParser=require('body-parser');

const app=express();
app.use(cors());
app.use(bodyParser.json());

app.get('/',(req,res)=>{
 res.json({project:'Hedi MIS Control Centre',client:'Steakz Restaurant Chain'});
});

app.get('/dashboard',(req,res)=>{
 res.json({sales:8450,orders:326,customers:120});
});

app.listen(3000,()=>console.log('Server running'));
