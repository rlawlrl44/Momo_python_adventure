'use strict';
const weldLab=(()=>{
// Synthetic sensor readings, 50 pipes with four readings each. Fixed seed for repeatable grading.
const weldSource=`import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier
from sklearn.metrics import accuracy_score
sensors = ["DV_R", "DA_R", "AV_R", "AA_R", "PM_R"]
rng = np.random.RandomState(7)
base = rng.normal(size=(50, 5))
a = base.repeat(4,axis=0) + rng.normal(size=(200, 5))*0.55
weld = pd.DataFrame((a * [2, 6, 2, 7, 12] + [30, 450, 32, 400, 9600]).round(2), columns=sensors)
weld.insert(0, "PIPE_NO", np.arange(200)//4)
weld["FIN_JGMT"] = (base[:,4] + base[:,3]*0.55 < 0.8).astype(int).repeat(4)`;
const weldTarget=weldSource+'\n'+"y = (weld[\"FIN_JGMT\"] == 0).astype(int)";
const weldSplit=weldSource+'\n'+"X = weld[sensors]\ny = (weld[\"FIN_JGMT\"] == 0).astype(int)\nX_train, X_temp, y_train, y_temp = train_test_split(X, y, test_size=0.2, random_state=42)\nX_val, X_test, y_val, y_test = train_test_split(X_temp, y_temp, test_size=0.5, random_state=42)";
return {weldSource,weldTarget,weldSplit};
})();
if(typeof module!=='undefined')module.exports=weldLab;
