from collections import deque
import time


class AttentionEngine:
    def __init__(self, weights=None):
        """
        Initialize attention engine.
        
        Args:
            weights: dict with keys {head_pose, eye, expression, yawn, noise}
        """
        if weights is None:
            weights = {}
        
        # Set default weights
        self.weights = {
            "head_pose": weights.get("head_pose", 0.35),
            "eye": weights.get("eye", 0.25),
            "expression": weights.get("expression", 0.20),
            "yawn": weights.get("yawn", 0.10),
            "noise": weights.get("noise", 0.05)
        }
        
        self.score_buffer = deque(maxlen=300)
        self.last_window_score = 0.5
        self.last_window_time = time.time()
        self.comprehension_log = []

    def update(self, head_data, eye_data, expr_data, mouth_data, noise=0, proximity_modifier=1.0):
        """
        Update attention score with latest sensor data.
        
        Args:
            head_data: dict with head_pose_score
            eye_data: dict with eye_score
            expr_data: dict with expression_score
            mouth_data: dict with yawn_penalty
            noise: float noise level 0-1
            proximity_modifier: float proximity adjustment 0-1
            
        Returns:
            dict: current state with score, level, color
        """
        try:
            head_data = head_data or {}
            eye_data = eye_data or {}
            expr_data = expr_data or {}
            mouth_data = mouth_data or {}
            noise = float(noise or 0.0)
            proximity_modifier = float(proximity_modifier or 1.0)

            # Compute raw score
            raw = (
                self.weights["head_pose"] * head_data.get("head_pose_score", 0.5) +
                self.weights["eye"] * eye_data.get("eye_score", 0.75) +
                self.weights["expression"] * expr_data.get("expression_score", 0.75) -
                self.weights["yawn"] * mouth_data.get("yawn_penalty", 0.0) -
                self.weights["noise"] * noise
            ) * proximity_modifier
            
            # Clamp to 0.0-1.0
            raw = max(0.0, min(1.0, raw))
            
            # Append to buffer
            self.score_buffer.append(raw)
            
            # Recompute window score every 10 seconds
            current_time = time.time()
            if current_time - self.last_window_time >= 10.0:
                if len(self.score_buffer) > 0:
                    self.last_window_score = sum(self.score_buffer) / len(self.score_buffer)
                    self.last_window_score = max(0.0, min(1.0, float(self.last_window_score)))
                self.last_window_time = current_time
            
            return self.get_current_state()
            
        except Exception as e:
            print(f"Error in AttentionEngine.update: {e}")
            return self.get_current_state()

    def get_current_state(self):
        """
        Get current attention state.
        
        Returns:
            dict: {score, level, color}
        """
        try:
            score = max(0.0, min(1.0, float(self.last_window_score)))
            
            if score >= 0.80:
                level = "Highly Attentive"
                color = "#6daa45"
            elif score >= 0.55:
                level = "Moderately Attentive"
                color = "#e8af34"
            elif score >= 0.30:
                level = "Distracted"
                color = "#bb653b"
            else:
                level = "Drowsy"
                color = "#dd6974"
            
            return {
                "score": float(score),
                "level": level,
                "color": color
            }
            
        except Exception as e:
            print(f"Error in AttentionEngine.get_current_state: {e}")
            return {
                "score": 0.5,
                "level": "Moderately Attentive",
                "color": "#e8af34"
            }

    def log_comprehension(self, button_type):
        """
        Log a comprehension button press.
        
        Args:
            button_type: str type of button pressed
        """
        try:
            timestamp = time.strftime("%Y-%m-%d %H:%M:%S")
            self.comprehension_log.append({
                "time": timestamp,
                "type": button_type
            })
        except Exception as e:
            print(f"Error in AttentionEngine.log_comprehension: {e}")
