import path from "node:path";

function routes(app, siteroot) {
    app.get('/', function(req, res) {
        res.sendFile(path.join(siteroot,"www/login.html"))
    })

    app.post('/api/login', function(req, res){
        if (!req.body){
            return res.sendStatus(400);
        }

        const customers = [
            {
                email: "abc@com.au",
                password: "123"
            },
            {
                email: "def@com.au",
                password: "456"
            },
            {
                email: "hotdogs@email.com",
                password: "12345"
            }
        ];

        let customer = {};
        customer.message = "";
        customer.valid = false;

        const foundCustomer = customers.find(c =>
            c.email === req.body.email &&
            c.password === req.body.password
        );

        if (foundCustomer) {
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