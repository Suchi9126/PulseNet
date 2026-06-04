import cv2
from vision.face_detector import FaceDetector


cap = cv2.VideoCapture(0)
detector = FaceDetector()

while True:
    ret, frame = cap.read()
    if not ret:
        break

    landmarks, frame = detector.detect(frame)
    if landmarks:
        print("Face detected! Landmark count:", len(landmarks))

    cv2.imshow("Test", frame)
    if cv2.waitKey(1) & 0xFF == ord("q"):
        break

cap.release()
cv2.destroyAllWindows()
