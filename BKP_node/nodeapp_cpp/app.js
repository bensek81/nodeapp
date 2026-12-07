var createError = require('http-errors');
var express = require('express');
var session = require('express-session');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var util = require('util');


var app = express();
// Allow Angular Hub iframe & localhost CORS
app.use(function(req, res, next) {
  res.removeHeader('X-Frame-Options');
  const origin = req.headers.origin;
  if (origin && /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-Requested-With');
  }
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});
let _prettierMiddleware = null;
app.use(function(req, res, next) {
  if (req.query && req.query.beautify === 'yes') {
    if (!_prettierMiddleware) {
      _prettierMiddleware = require('express-prettier')({ query: { name: 'beautify', value: 'yes' }, fallbackOnError: true });
    }
    return _prettierMiddleware(req, res, next);
  }
  next();
});
var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var linksRouter = require('./routes/links-route');
var fileRouter = require('./routes/file-route');
var emailRouter = require('./routes/email-route');
var crudRouter = require('./routes/crud-route');
var keywordsRouter = require('./routes/keywords');

var createRouter = require('./routes/create-route');
var readRouter = require('./routes/read-route');
var updateRouter = require('./routes/update-route');
var deleteRouter = require('./routes/delete-route');
var searchRouter = require('./routes/search-route');


var registrationRouter = require('./routes/registration-route');
var loginRouter = require('./routes/login-route');
var dashboardRouter = require('./routes/dashboard-route');
var logoutRouter = require('./routes/logout-route');

var imageRouter = require('./routes/image-route');
//example d insert avec mongodb
/*
var insertRouter = require('./routes/user-route');
var fetchRouter = require('./routes/fetch-route');
var updatemongoRouter = require('./routes/update-mongo-route');
var crud_mongo_Router = require('./routes/crud_mongo_route');
*/

/*
app.post(function(req, res, next){
    next();
});

*/
// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({
    extended: false
}));
app.use(cookieParser());
app.use(session({
    secret: '123456cat',
    resave: false,
    saveUninitialized: true,
    cookie: {
        maxAge: 60000
    }
}));

app.use(express.static(path.join(__dirname, 'public'))); //old

app.use('/crud', createRouter);
app.use('/crud', readRouter);
app.use('/crud', updateRouter);
app.use('/crud', deleteRouter);
app.use('/crud', searchRouter);
app.use('/', indexRouter);
app.use('/', imageRouter);
app.use('/users', usersRouter);
app.use('/links', linksRouter);
app.use('/file', fileRouter);
app.use('/crudy', crudRouter);
app.use('/keywords', keywordsRouter);
app.use('/', registrationRouter);
app.use('/', loginRouter);
app.use('/', dashboardRouter);
app.use('/', logoutRouter);
app.use('/', emailRouter);

//example d insert avec mongodb
/*
app.use('/', insertRouter);
app.use('/', fetchRouter);
app.use('/', updatemongoRouter);
app.use('/crud_mongo', crud_mongo_Router);
*/


// catch 404 and forward to error handler
app.use(function(req, res, next) {
    next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
    // set locals, only providing error in development
    res.locals.message = err.message;
    res.locals.error = req.app.get('env') === 'development' ? err : {};

    // render the error page
    res.status(err.status || 500);
    res.render('error');
});


module.exports = app;