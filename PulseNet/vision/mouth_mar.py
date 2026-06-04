import time


class MouthAnalyzer:
    MAR_THRESHOLD = 0.65
    YAWN_TIME = 2.0  # seconds
    COOLDOWN = 5.0  # seconds
    
    def __init__(self):
        """Initialize mouth analyzer."""
        self.yawn_start_time = None
        self.last_yawn_time = 0.0
        self.yawn_detected = False

    def analyze(self, landmarks, frame_w, frame_h):
        """
        Analyze mouth state and detect yawns.
        
        Args:
            landmarks: MediaPipe landmarks
            frame_w: Frame width
            frame_h: Frame height
            
        Returns:
            dict: {mar, yawn_detected, yawn_penalty}
        """
        try:
            if landmarks is None:
                return {"mar": 0.0, "yawn_detected": False, "yawn_penalty": 0.0}
            
            current_time = time.time()
            
            # Get points for MAR calculation
            # MediaPipe indices:
            # 13 = upper lip top
            # 14 = lower lip bottom
            # 78 = left corner
            # 308 = right corner
            
            upper_lip_y = landmarks[13].y * frame_h
            lower_lip_y = landmarks[14].y * frame_h
            left_corner_x = landmarks[78].x * frame_w
            right_corner_x = landmarks[308].x * frame_w
            
            vertical_distance = abs(upper_lip_y - lower_lip_y)
            horizontal_distance = abs(right_corner_x - left_corner_x)
            
            if horizontal_distance == 0:
                mar = 0.0
            else:
                mar = vertical_distance / horizontal_distance
            
            yawn_detected = False

            # Detect sustained yawn
            if mar > self.MAR_THRESHOLD:
                if self.yawn_start_time is None:
                    self.yawn_start_time = current_time
                else:
                    elapsed = current_time - self.yawn_start_time
                    if elapsed > self.YAWN_TIME:
                        # Check cooldown
                        time_since_last_yawn = current_time - self.last_yawn_time
                        if time_since_last_yawn > self.COOLDOWN:
                            yawn_detected = True
                            self.last_yawn_time = current_time
                            self.yawn_start_time = None
            else:
                self.yawn_start_time = None

            self.yawn_detected = yawn_detected
            yawn_penalty = 0.10 if yawn_detected else 0.0
            
            return {
                "mar": float(mar),
                "yawn_detected": yawn_detected,
                "yawn_penalty": yawn_penalty
            }
            
        except Exception as e:
            print(f"Error in MouthAnalyzer.analyze: {e}")
            return {"mar": 0.0, "yawn_detected": False, "yawn_penalty": 0.0}
