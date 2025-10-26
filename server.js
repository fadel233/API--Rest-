console.log('Démarrage...')

const http = require('http')

const server = http.createServer((req, res) => {
    const {method, url} = req;
    let tickets =[]
   
    if(method === 'GET' && url === '/'){
         res.writeHead(200, {'Content-Type': 'text/html'})
         res.end('<h1>Bienvenue sur serveur Node.js !</h1>')
    } else if(method === 'GET' && url === '/api') {
         res.writeHead(200, {'Content-Type': 'text/html'})
         res.end('<h1>Api page !</h1>') 
         
    }  else if (method === 'POST' && url === '/api/tickets') {
        let body =''
         
        req.on('data', chunk => {
            body += chunk.toString()
        })

        req.on('end', ()=> {
            const data =JSON.parse(body)
            console.log("Données recues :", data)
         res.writeHead(201, {'Content-Type': 'application/json'})
         res.end(JSON.stringify({confirmation: 'Ticket bien créer'})) 

         })

    }
    
    else {
        res.writeHead(404, {'Content-Type': 'text/html'})
         res.end('<h1> Not found !</h1>')
     }
})

server.listen(3000, () => {
    console.log('Serveur en écoute sur http://localhost:3000')
})