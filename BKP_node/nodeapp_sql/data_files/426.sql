426

Tue Oct 12 2021 10:54:17 GMT+0100 (GMT+01:00)

 brew start mysql

brew services restart mysql brew install mysql @ 5.7 # 添加mysql到环境变量 echo 'export PATH="/opt/homebrew/opt/mysql@5.7/bin:$PATH"' > > ~ /.zshrc # 刷新 source ~ /.zshrc # 查看当前版本 mysql --version  # 没有提示你默认密码是多少 通过下面的命令直接修改密码 mysqladmin -u root password "你的密码"  # 然后重启mysql服务 mysql.server restart 12345678910111213141516
brew services start mysql @ 5.7

