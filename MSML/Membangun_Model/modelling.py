import mlflow
import mlflow.sklearn
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score
import pandas as pd
import os 

# Mulai tracking MLflow
mlflow.autolog()

# Load dataset yang sudah dipreprocessing
df = pd.read_csv(os.path.join("MSML", "preprocessing", "student-mat-preprocessing.csv"))
# X = df.drop("target", axis=1)
y = df[['G1', 'G2', 'G3']].mean(axis=1)  # Target variable as average of G1, G2, G3

# Split data
X_train, X_test, y_train, y_test = train_test_split(df, y, test_size=0.2, random_state=42)

# Training model
with mlflow.start_run():
    model = LogisticRegression()
    model.fit(X_train, y_train)
    predictions = model.predict(X_test)
    acc = accuracy_score(y_test, predictions)
    print(f"Akurasi: {acc}")
