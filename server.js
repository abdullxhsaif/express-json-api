const express = require(`express`)
const app = express()

app.use(express.json())

app.get(`/saif`,(req,res) => {
    res.sendFile(__dirname + `/index.html`)
})

app.post(`/sendData`,(req,res) => {
    console.log(req.body)
    res.send(`data recieved`)
})

app.listen(5000,() => {
    console.log(`server is running`);
})