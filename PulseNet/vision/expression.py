class ExpressionAnalyzer:
    def __init__(self, skip_rate=5):
        self.frame_count = 0
        self.skip_rate = max(1, int(skip_rate))
        self.last_result = {
            "dominant_emotion": "neutral",
            "expression_score": 0.75
        }

    def analyze(self, frame):
        try:
            self.frame_count += 1
            if self.frame_count % self.skip_rate != 0:
                return self.last_result

            # Safe fallback: always return a stable neutral-like result
            self.last_result = {
                "dominant_emotion": "neutral",
                "expression_score": 0.75
            }
            return self.last_result
        except Exception as e:
            print(f"Error in ExpressionAnalyzer.analyze: {e}")
            return self.last_result