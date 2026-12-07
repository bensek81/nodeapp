142

Tue Oct 12 2021 11:27:41 GMT+0000 (temps universel coordonné)

 ModuleNotFoundError: No module named 'sklearn.cross validation'

Substitute cross_validation to model_selection
#Substitute cross_validation to model_selection from sklearn.model_selection
import train_test_split
#train_test_split is now in model_selection.Just type: from sklearn.model_selection
import train_test_split #it should work
ImportError: No module named sklearn.cross_validation
from sklearn.model_selection
import train_test_split

