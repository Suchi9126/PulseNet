import cv2
import mediapipe as mp


class FaceDetector:
    def __init__(self):
        """Initialize MediaPipe FaceMesh detector."""
        try:
            self.mp_face_mesh = mp.solutions.face_mesh
            self.face_mesh = self.mp_face_mesh.FaceMesh(
                max_num_faces=1,
                refine_landmarks=True,
                min_detection_confidence=0.5,
                min_tracking_confidence=0.5
            )
        except Exception as e:
            print(f"Error initializing FaceDetector: {e}")
            self.face_mesh = None

    def detect(self, frame):
        """
        Detect face landmarks in frame.
        
        Args:
            frame: OpenCV BGR frame
            
        Returns:
            tuple: (landmarks, frame) or (None, frame) if no face detected
        """
        try:
            if frame is None:
                return None, frame
            if self.face_mesh is None:
                return None, frame
            
            rgb_frame = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
            results = self.face_mesh.process(rgb_frame)
            
            if results.multi_face_landmarks and len(results.multi_face_landmarks) > 0:
                landmarks = results.multi_face_landmarks[0].landmark
                return landmarks, frame
            else:
                return None, frame
                
        except Exception as e:
            print(f"Error in FaceDetector.detect: {e}")
            return None, frame

    def get_point(self, landmarks, index, frame_w, frame_h):
        """
        Get (x, y) coordinates from landmark at index.
        
        Args:
            landmarks: MediaPipe landmarks object
            index: Index of the landmark
            frame_w: Frame width
            frame_h: Frame height
            
        Returns:
            tuple: (x, y) in pixel coordinates
        """
        try:
            lm = landmarks[index]
            return (int(lm.x * frame_w), int(lm.y * frame_h))
        except Exception as e:
            print(f"Error in FaceDetector.get_point: {e}")
            return (0, 0)