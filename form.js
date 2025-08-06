const http=require('http')
const fs=require('fs')
http.createServer((req, resp)=>{
    fs.readFile("html/form.html",'utf-8',(error,data)=>{
        
        if(error)
        {
            resp.writeHead(500,{'Content-Type':"text/plain"})
            resp.end("Internal Server Error");
            return
        }
        resp.writeHead(200,{"Content-Type":"text/html"})
        if(req.url=="/"){
        resp.write(data)
    }else if(req.url=="/submit"){
        resp.write("<h1> Data Submited </h1>")
    }
    resp.end();
    })
    
}).listen(3200)
// http.createServer((req,resp)=>{
//     resp.writeHead(200,{"Content-Type":"text/html"})
//     console.log(req.url)
//     if(req.url=="/"){
//         resp.write(`
//         <form action="/submit" method="post">
//         <h1>
//         <input type="text" placeholder="Ente Name" name="name"/>
//         <input type="email" placeholder="Ente email" name="email"/>
//         <button>Submit</button>
//         </h1>
//         </form>`)
//     }else if(req.url=="/submit"){
//         resp.write("<h1> Data Submited </h1>")
//     }
// resp.end()
// }).listen(2000)