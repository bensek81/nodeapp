125

Tue Oct 12 2021 11:27:39 GMT+0000 (temps universel coordonné)

 Message: 'chromedriver' executable needs to be in PATH. Please see https://sites.google.com/a/chromium.org/chromedriver/home

You can download ChromeDriver here: https: //sites.google.com/a/chromium.org/chromedriver/downloads  Then you have multiple options:  add it to your system path put it in the same directory as your python script specify the location directly via executable_path  driver = webdriver.Chrome(executable_path='C:/path/to/chromedriver.exe') 
    from selenium
import webdriver from webdriver_manager.chrome
import ChromeDriverManager driver = webdriver.Chrome(ChromeDriverManager().install())
driver = webdriver.Chrome('/path/to/chromedriver')

