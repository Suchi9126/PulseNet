import os
import numpy as np
import pandas as pd
from datetime import datetime


def generate_class_dataset(n_students=30, duration_minutes=45, interval_seconds=30):
    """
    Generate a sample class dataset with attention scores.
    
    Args:
        n_students: Number of students (default 30)
        duration_minutes: Duration of class session (default 45)
        interval_seconds: Sampling interval (default 30 seconds)
    """
    np.random.seed(42)
    
    # Generate timestamps
    timestamps = pd.date_range(
        start="09:00",
        periods=duration_minutes * 60 // interval_seconds,
        freq=f"{int(interval_seconds)}s"
    )
    
    # Students to be less attentive
    distracted_students = {8, 17, 23, 29}
    
    data = []
    
    for i, timestamp in enumerate(timestamps):
        for s in range(1, n_students + 1):
            # Row and column position in classroom
            row_num = ((s - 1) // 6) + 1
            col_num = ((s - 1) % 6) + 1
            
            # Base attention by seating position
            base_attention = 0.80 - (row_num - 1) * 0.06
            
            # Distracted students
            if s in distracted_students:
                base_attention -= 0.20
            
            # Time factor (dip at ~20 minutes)
            time_factor = 1.0 - 0.25 * np.exp(-((i - 40) ** 2) / 200)
            
            # Compute score
            score = base_attention * time_factor + np.random.normal(0, 0.05)
            score = np.clip(score, 0.05, 1.0)
            
            # Component scores with noise
            head_score = np.clip(score + np.random.normal(0, 0.05), 0, 1)
            eye_score = np.clip(score + np.random.normal(0, 0.05), 0, 1)
            expr_score = np.clip(score + np.random.normal(0, 0.05), 0, 1)
            
            # Yawn flag
            yawn_flag = 1 if score < 0.35 and np.random.random() < 0.2 else 0
            noise_flag = 0
            
            # Comprehension mapping
            if score > 0.70:
                comprehension = "Mostly Understood"
            elif score > 0.45:
                comprehension = "Mixed"
            else:
                comprehension = "Mostly NotUnderstood"
            
            data.append({
                "timestamp": timestamp,
                "student_id": f"S{s:02d}",
                "row": row_num,
                "col": col_num,
                "attention_score": score,
                "head_pose_score": head_score,
                "eye_score": eye_score,
                "expression_score": expr_score,
                "yawn_flag": yawn_flag,
                "noise_flag": noise_flag,
                "comprehension": comprehension
            })
    
    # Create DataFrame
    df = pd.DataFrame(data)
    
    # Save to CSV
    data_dir = os.path.join("data")
    os.makedirs(data_dir, exist_ok=True)
    csv_path = os.path.join(data_dir, "sample_class_session.csv")
    df.to_csv(csv_path, index=False)
    
    print(f"Generated {len(df)} rows in {csv_path}")


if __name__ == "__main__":
    generate_class_dataset()
