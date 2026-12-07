136

Mon Oct 11 2021 22:00:09 GMT+0000 (temps universel coordonné)

 Failed to install gems via Bundler.

Failed to install gems via Bundler.I solved this issue this way: bundle update git add Gemfile.lock git commit - m 'Update Gemfile.lock for Heroku'
git push heroku master

