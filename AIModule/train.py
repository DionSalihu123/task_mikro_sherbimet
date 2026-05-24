import numpy as np
import pandas as pd
from sklearn.ensemble import IsolationForest
import joblib
import random
from datetime import datetime, timedelta

def generate_normal_logins(n=200):
    """
    Generate 200 normal login attempts with realistic patterns.
    Features: IP (as numeric), hour of day, success (1), user_agent (encoded)
    """
    logins = []
    
    # Generate normal IPs (simulated as numeric for simplicity)
    # Normal users typically login from consistent IP ranges
    base_ips = [1000000, 2000000, 3000000, 4000000, 5000000]
    
    for i in range(n):
        # Pick a base IP and add small variation (same geographic region)
        base_ip = random.choice(base_ips)
        ip = base_ip + random.randint(0, 999)
        
        # Normal login hours: mostly 8 AM - 10 PM
        hour = random.choices(
            range(8, 23),  # 8 AM to 10 PM
            weights=[1] * 15,
            k=1
        )[0]
        
        # Normal logins are successful
        success = 1
        
        # User agent (encoded as numeric: 0=Chrome, 1=Firefox, 2=Safari, 3=Edge)
        user_agent = random.choices(
            [0, 1, 2, 3],
            weights=[0.6, 0.2, 0.15, 0.05],  # Chrome most common
            k=1
        )[0]
        
        logins.append({
            'ip': ip,
            'hour': hour,
            'success': success,
            'user_agent': user_agent
        })
    
    return pd.DataFrame(logins)

def train_isolation_forest():
    """
    Train Isolation Forest model on normal login data.
    """
    print("Generating 200 normal login samples...")
    normal_logins = generate_normal_logins(200)
    
    print("\nNormal login data sample:")
    print(normal_logins.head(10))
    print(f"\nTotal samples: {len(normal_logins)}")
    
    # Prepare features
    features = ['ip', 'hour', 'success', 'user_agent']
    X = normal_logins[features]
    
    print("\nTraining Isolation Forest model...")
    # contamination=0.1 means we expect ~10% anomalies
    model = IsolationForest(
        n_estimators=100,
        contamination=0.1,
        random_state=42,
        max_samples='auto'
    )
    
    model.fit(X)
    
    # Save the model
    joblib.dump(model, 'isolation_forest.pkl')
    print("\nModel saved as 'isolation_forest.pkl'")
    
    # Test the model on training data
    predictions = model.predict(X)
    anomaly_scores = model.decision_function(X)
    
    print("\nModel evaluation on training data:")
    print(f"Normal samples detected as normal: {sum(predictions == 1)}")
    print(f"Normal samples detected as anomaly: {sum(predictions == -1)}")
    print(f"Average anomaly score: {anomaly_scores.mean():.4f}")
    
    # Display some sample predictions
    print("\nSample predictions:")
    test_data = normal_logins.head(5).copy()
    test_data['prediction'] = predictions[:5]
    test_data['anomaly_score'] = anomaly_scores[:5]
    print(test_data)
    
    return model

if __name__ == "__main__":
    print("=" * 60)
    print("AI Anomaly Detection - Isolation Forest Training")
    print("=" * 60)
    
    model = train_isolation_forest()
    
    print("\n" + "=" * 60)
    print("Training completed successfully!")
    print("=" * 60)
