import path from "node:path";

function routes(app, siteroot) {
    app.get('/', function(req, res) {
        res.sendFile(path.join(siteroot,"www/login.html"))
    })

    app.post('/api/login', function(req, res){
        if (!req.body){
            return res.sendStatus(400);
        }

        let customer = {};
        customer.message = "";
        customer.valid = false;

        if (req.body.email == "abc@com.au" && req.body.password == "123") {
            customer.valid = true;
            customer.message = "Successful Login" ;       
        }else{
            customer.valid = false;
            customer.message = "Credentials do not match.";
        }

        res.send(customer);
    })
}

export {routes};