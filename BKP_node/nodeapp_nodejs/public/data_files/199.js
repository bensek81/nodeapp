199

Thu Oct 14 2021 19:40:19 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  get ini file with node js

var fs = require('fs'),
    ini = require('ini')

var config = ini.parse(fs.readFileSync('./config.ini', 'utf-8'))

config.scope = 'local'
config.database.database = 'use_another_database'
config.paths.default.tmpdir = '/tmp'
delete config.paths.default.datadir
config.paths.default.array.push('fourth value')

fs.writeFileSync('./config_modified.ini', ini.stringify(config, {
    section: 'section'
}))

