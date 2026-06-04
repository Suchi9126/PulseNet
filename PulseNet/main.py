import cv2
import threading
import time

from vision.face_detector import FaceDetector
from vision.head_pose import HeadPoseEstimator
from vision.eye_ear import EyeAnalyzer
from vision.mouth_mar import MouthAnalyzer
from vision.expression import ExpressionAnalyzer
from scoring.attention_engine import AttentionEngine
from api_server import app, state


def vision_loop(stop_event):
    """Main vision processing loop."""
    cap = None
    try:
        head_pose = HeadPoseEstimator(640, 480)
        face_detector = FaceDetector()
        eye_analyzer = EyeAnalyzer()
        mouth_analyzer = MouthAnalyzer()
        expr_analyzer = ExpressionAnalyzer()
        attention_engine = AttentionEngine()

        while not stop_event.is_set():
            try:
                if cap is None or not cap.isOpened():
                    cap = cv2.VideoCapture(0)
                    cap.set(cv2.CAP_PROP_FRAME_WIDTH, 640)
                    cap.set(cv2.CAP_PROP_FRAME_HEIGHT, 480)
                    if not cap.isOpened():
                        time.sleep(1.0)
                        continue

                ret, frame = cap.read()
                if not ret or frame is None:
                    time.sleep(0.05)
                    continue

                landmarks, _ = face_detector.detect(frame)

                if landmarks is not None:
                    head_data = head_pose.estimate(landmarks)
                    eye_data = eye_analyzer.analyze(landmarks, 640, 480)
                    expr_data = expr_analyzer.analyze(frame)
                    mouth_data = mouth_analyzer.analyze(landmarks, 640, 480)

                    result = attention_engine.update(
                        head_data,
                        eye_data,
                        expr_data,
                        mouth_data,
                        noise=0.0,
                        proximity_modifier=1.0
                    )

                    state["score"] = result.get("score", 0.5)
                    state["level"] = result.get("level", "Moderately Attentive")
                    state["color"] = result.get("color", "#e8af34")
                    state["head_pose_score"] = head_data.get("head_pose_score", 0.5)
                    state["eye_score"] = eye_data.get("eye_score", 0.75)
                    state["expression_score"] = expr_data.get("expression_score", 0.75)
                    state["yawn_penalty"] = mouth_data.get("yawn_penalty", 0.0)
                    state["dominant_emotion"] = expr_data.get("dominant_emotion", "neutral")

                time.sleep(0.01)

            except Exception as e:
                print(f"Error in vision loop: {e}")
                time.sleep(0.05)

    except Exception as e:
        print(f"Fatal error in vision_loop: {e}")
    finally:
        if cap is not None:
            cap.release()


def main():
    stop_event = threading.Event()
    vision_thread = threading.Thread(target=vision_loop, args=(stop_event,), daemon=True)
    vision_thread.start()

    app.run(port=5000, debug=False, use_reloader=False)


if __name__ == "__main__":
    main()
