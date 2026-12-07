237

Mon Oct 04 2021 19:24:23 GMT+0100 (GMT+01:00)

  code-examples  javascript  body-parser deprecated undefined extended provide extended option  ?

app.use(express.urlencoded({
    extended: true
}))
body - parser has been deprecated from express v4.*Use body - parser package instead.npm i body - parser
import bodyParser from "body-parser"; //for typscript code only, use require for js app.use(bodyParser.json()); app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.urlencoded());
app.use(bodyParser.json());

