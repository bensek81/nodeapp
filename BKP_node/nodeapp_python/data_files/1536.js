1536

Tue Oct 12 2021 11:30:13 GMT+0000 (temps universel coordonné)

 how to create virtual environment

#-- -- --FOR LINUX / MAC-- -- -- -- - # #installing venv sudo apt - get install python3 .6 - venv #creating virtual env python3 - m venv env #activating virtual env source env / bin / activate #-- -- -- - FOR WINDOWS-- -- -- -- --# #installing venv py - m pip install--user virtualenv #creating virtual env py - m venv env #activating virtual env.\env\ Scripts\ activate
python3 - m venv env python - m virtualenv env #py2 source env / bin / activate #all this is on same directory
#
for windows 10 py - m venv myvirtualenv myvirtualenv\ Scripts\ activate #!!!!use "\" not " / " !!!!!
pip install virtualenv cd projectfolder #go to project folder virtualenv projectname #create the folder projectname source projectname / bin / activate
python3 - m venv tutorial - env #name: tutorial - env tutorial - env\ Scripts\ activate #activate env deactivate #deactivate env
# install the package virtualenv pip install virtualenv # setup envioronment
for Data engineering pipeline virtualenv dataengineer_pipeline #
if using python >= 3.3 python - m venv dataengineer_pipeline # start the environment in linux using dataengineer_pipeline / bin / activate # or in windows dataengineer_pipeline\ Scripts\ activate.bat # when you are done using the environment, type in the command below deactivate

