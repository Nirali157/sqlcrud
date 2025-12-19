const express=require('express')
const productRoutes=require("./router/productrouter")

const app=express()
app.use(express.json())

app.use("/",productRoutes)

app.listen(6799,()=>{
    console.log('server listen')
})