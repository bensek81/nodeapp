==============================
 frameworks  nodejs  passport google authentication node js  
==============================
var GoogleStrategy = require( 'passport-google-oauth2' ).Strategy;

passport.use(new GoogleStrategy({
    clientID:     GOOGLE_CLIENT_ID,
    clientSecret: GOOGLE_CLIENT_SECRET,
    callbackURL: "http://yourdomain:3000/auth/google/callback",
    passReqToCallback   : true
  },
  function(request, accessToken, refreshToken, profile, done) {
    User.findOrCreate({ googleId: profile.id }, function (err, user) {
      return done(err, user);
    });
  }
));
$ npm install passport-google-oauth2
  
==============================
850 at  Thu Oct 14 2021 20:42:00 GMT+0100 (GMT+01:00)
==============================
