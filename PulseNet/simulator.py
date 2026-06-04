import time
import csv
import random
from threading import Thread

class ClassroomSimulator:
    """
    Simulates live classroom data by streaming from CSV dataset.
    Replaces the need for real camera/hardware during demo.
    """
    
    def __init__(self, csv_path="data/sample_class_session.csv"):
        self.data = []
        self.idx = 0
        self.running = False
        self.current_state = self._generate_empty_state()
        self.load_data(csv_path)
        print(f"[Simulator] Loaded {len(self.data)} rows from {csv_path}")
    
    def _generate_empty_state(self):
        """Creates initial empty state structure matching your backend"""
        return {
            "score": 50,
            "level": "moderate",
            "color": "yellow",
            "emotion": "neutral",
            "noise": 30,
            "distance": 40,
            "head_pose": {"yaw": 0, "pitch": 0, "roll": 0},
            "eye": {"ear": 0.5, "drowsy": False},
            "yawn": {"mar": 0.3, "yawning": False},
            "comprehension": {
                "understood": 15,
                "mixed": 10,
                "needs_help": 5
            },
            "alerts": [],
            "idx": 0,
            "students": []
        }
    
    def load_data(self, path):
        """Load CSV dataset"""
        try:
            with open(path, newline='', encoding='utf-8') as f:
                reader = csv.DictReader(f)
                self.data = list(reader)
            print(f"[Simulator] Successfully loaded {len(self.data)} rows from {path}")
        except FileNotFoundError:
            print(f"[Simulator] WARNING: {path} not found. Using empty data.")
            self.data = []
    
    def _generate_student_grid(self, avg_score):
        """Generate 30 student seats with varying scores"""
        students = []
        for i in range(30):
            variance = random.randint(-15, 15)
            score = max(0, min(100, avg_score + variance))
            
            if score >= 70:
                status = "focused"
                color = "green"
            elif score >= 40:
                status = "moderate"
                color = "yellow"
            else:
                status = "distracted"
                color = "red"
            
            has_doubt = random.random() < 0.10
            
            students.append({
                "id": i,
                "score": round(score, 1),
                "status": status,
                "color": color,
                "doubt": has_doubt,
                "emotion": random.choice(["focused", "tired", "confused", "neutral"])
            })
        
        return students
    
    def get_current_state(self):
        """Return current simulated state"""
        return self.current_state
    
    def start(self):
        """Start the simulation loop in background thread"""
        if self.running:
            return
        
        self.running = True
        self.thread = Thread(target=self._stream_loop, daemon=True)
        self.thread.start()
        print("[Simulator] Simulation started")
    
    def stop(self):
        """Stop the simulation"""
        self.running = False
        if hasattr(self, 'thread'):
            self.thread.join(timeout=2)
        print("[Simulator] Simulation stopped")
    
    def _stream_loop(self):
        """Main simulation loop - runs in background"""
        while self.running:
            if len(self.data) == 0:
                time.sleep(2)
                continue
            
            if self.idx < len(self.data):
                row = self.data[self.idx]
                
                try:
                    base_score = float(row.get('attention_score', 50))
                    noise_level = float(row.get('noise_level', 30))
                    
                    variation = random.randint(-5, 5)
                    current_score = max(0, min(100, base_score + variation))
                    current_noise = max(0, noise_level + random.randint(-2, 2))
                    
                    if current_score >= 70:
                        level = "focused"
                        color = "green"
                    elif current_score >= 40:
                        level = "moderate"
                        color = "yellow"
                    else:
                        level = "distracted"
                        color = "red"
                    
                    self.current_state['score'] = round(current_score, 1)
                    self.current_state['level'] = level
                    self.current_state['color'] = color
                    self.current_state['noise'] = round(current_noise, 1)
                    self.current_state['idx'] = self.idx
                    self.current_state['students'] = self._generate_student_grid(current_score)
                    
                    if current_score < 40:
                        self.current_state['comprehension']['needs_help'] = min(30, 
                            self.current_state['comprehension']['needs_help'] + 1)
                    elif current_score > 70:
                        self.current_state['comprehension']['understood'] = min(30,
                            self.current_state['comprehension']['understood'] + 1)
                    
                except Exception as e:
                    print(f"[Simulator] Error processing row {self.idx}: {e}")
                
                self.idx += 1
                
                if self.idx >= len(self.data):
                    self.idx = 0
                    print("[Simulator] Looping back to start of dataset")
            
            time.sleep(2)
