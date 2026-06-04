import numpy as np
import time


class EyeAnalyzer:
    # MediaPipe eye indices
    LEFT_EYE_INDICES = [362, 385, 387, 263, 373, 380]
    RIGHT_EYE_INDICES = [33, 160, 158, 133, 153, 144]
    
    EAR_THRESHOLD = 0.20
    DROWSY_TIME = 1.5  # seconds
    
    def __init__(self):
        """Initialize eye analyzer."""
        self.drowsiness_start_time = None
        self.is_drowsy = False

    def _distance(self, p1, p2):
        """Compute Euclidean distance between two points."""
        try:
            return np.linalg.norm(np.array(p1) - np.array(p2))
        except Exception as e:
            print(f"Error in _distance: {e}")
            return 0.0

    def _ear(self, landmarks, indices, w, h):
        """
        Compute Eye Aspect Ratio.
        
        Args:
            landmarks: MediaPipe landmarks
            indices: Eye indices [p1, p2, p3, p4, p5, p6]
            w: Frame width
            h: Frame height
            
        Returns:
            float: EAR value
        """
        try:
            p1 = np.array([landmarks[indices[0]].x * w, landmarks[indices[0]].y * h])
            p2 = np.array([landmarks[indices[1]].x * w, landmarks[indices[1]].y * h])
            p3 = np.array([landmarks[indices[2]].x * w, landmarks[indices[2]].y * h])
            p4 = np.array([landmarks[indices[3]].x * w, landmarks[indices[3]].y * h])
            p5 = np.array([landmarks[indices[4]].x * w, landmarks[indices[4]].y * h])
            p6 = np.array([landmarks[indices[5]].x * w, landmarks[indices[5]].y * h])
            
            vertical1 = self._distance(p2, p6)
            vertical2 = self._distance(p3, p5)
            horizontal = self._distance(p1, p4)
            
            if horizontal == 0:
                return 0.25
            
            ear = (vertical1 + vertical2) / (2.0 * horizontal)
            return ear
            
        except Exception as e:
            print(f"Error in _ear: {e}")
            return 0.25

    def analyze(self, landmarks, frame_w, frame_h):
        """
        Analyze eye state.
        
        Args:
            landmarks: MediaPipe landmarks
            frame_w: Frame width
            frame_h: Frame height
            
        Returns:
            dict: {ear, is_drowsy, eye_score}
        """
        try:
            if landmarks is None:
                self.drowsiness_start_time = None
                self.is_drowsy = False
                return {"ear": 0.25, "is_drowsy": False, "eye_score": 0.75}
            
            left_ear = self._ear(landmarks, self.LEFT_EYE_INDICES, frame_w, frame_h)
            right_ear = self._ear(landmarks, self.RIGHT_EYE_INDICES, frame_w, frame_h)
            
            avg_ear = (left_ear + right_ear) / 2.0
            avg_ear = max(0.0, float(avg_ear))
            
            # Track drowsiness
            if avg_ear < self.EAR_THRESHOLD:
                if self.drowsiness_start_time is None:
                    self.drowsiness_start_time = time.time()
                else:
                    elapsed = time.time() - self.drowsiness_start_time
                    if elapsed > self.DROWSY_TIME:
                        self.is_drowsy = True
            else:
                self.drowsiness_start_time = None
                self.is_drowsy = False
            
            # Score
            if avg_ear > 0.25:
                eye_score = 1.0
            elif avg_ear >= 0.20:
                eye_score = 0.5
            else:
                eye_score = 0.0
            
            return {
                "ear": float(avg_ear),
                "is_drowsy": self.is_drowsy,
                "eye_score": eye_score
            }
            
        except Exception as e:
            print(f"Error in EyeAnalyzer.analyze: {e}")
            return {"ear": 0.25, "is_drowsy": False, "eye_score": 0.75}
