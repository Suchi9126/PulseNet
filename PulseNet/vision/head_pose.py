import cv2
import numpy as np


class HeadPoseEstimator:
    def __init__(self, frame_w, frame_h):
        self.frame_w = frame_w
        self.frame_h = frame_h

        self.model_points = np.array([
            [0.0, 0.0, 0.0],
            [0.0, -330.0, -65.0],
            [-225.0, 170.0, -135.0],
            [225.0, 170.0, -135.0],
            [-150.0, -150.0, -125.0],
            [150.0, -150.0, -125.0]
        ], dtype=np.float64)

        focal_length = frame_w
        center = (frame_w / 2.0, frame_h / 2.0)
        self.camera_matrix = np.array([
            [focal_length, 0, center[0]],
            [0, focal_length, center[1]],
            [0, 0, 1]
        ], dtype=np.float64)

        self.dist_coeffs = np.zeros((4, 1), dtype=np.float64)

        self.indices = [
            1,
            152,
            263,
            33,
            287,
            57
        ]

    def estimate(self, landmarks):
        try:
            if landmarks is None:
                return {"yaw": 0.0, "pitch": 0.0, "head_pose_score": 0.5}

            image_points = []
            for idx in self.indices:
                lm = landmarks[idx]
                image_points.append([lm.x * self.frame_w, lm.y * self.frame_h])

            image_points = np.array(image_points, dtype=np.float64)

            success, rotation_vec, translation_vec = cv2.solvePnP(
                self.model_points,
                image_points,
                self.camera_matrix,
                self.dist_coeffs,
                flags=cv2.SOLVEPNP_ITERATIVE
            )

            if not success:
                return {"yaw": 0.0, "pitch": 0.0, "head_pose_score": 0.5}

            rotation_matrix, _ = cv2.Rodrigues(rotation_vec)
            rq_result = cv2.RQDecomp3x3(rotation_matrix)

            if len(rq_result) == 6:
                euler_angles = rq_result[0]
            else:
                euler_angles = rq_result[-1]

            pitch = float(euler_angles[0])
            yaw = float(euler_angles[1])

            if abs(yaw) < 20 and abs(pitch) < 15:
                head_pose_score = 1.0
            elif abs(yaw) < 30 and abs(pitch) < 25:
                head_pose_score = 0.5
            else:
                head_pose_score = 0.0

            head_pose_score = max(0.0, min(1.0, head_pose_score))

            return {
                "yaw": yaw,
                "pitch": pitch,
                "head_pose_score": head_pose_score
            }

        except Exception as e:
            print(f"Error in HeadPoseEstimator.estimate: {e}")
            return {"yaw": 0.0, "pitch": 0.0, "head_pose_score": 0.5}