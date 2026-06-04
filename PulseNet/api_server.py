import os
from flask import Flask, jsonify, request
from flask_cors import CORS
import pandas as pd
from simulator import ClassroomSimulator


app = Flask(__name__)
CORS(app)

# Initialize and start simulator
simulator = ClassroomSimulator(csv_path="data/sample_class_session.csv")
simulator.start()

# Module-level state
state = {
    "score": 0.72,
    "level": "Moderately Attentive",
    "color": "#e8af34",
    "head_pose_score": 0.80,
    "eye_score": 0.75,
    "expression_score": 0.65,
    "yawn_penalty": 0.0,
    "dominant_emotion": "neutral",
    "arduino": {
        "connected": False,
        "distance": 45,
        "noise": 0
    },
    "comprehension_log": []
}


@app.route("/api/state", methods=["GET"])
def get_state():
    """Get current simulator state."""
    try:
        current = simulator.get_current_state()
        return jsonify(current)
    except Exception as e:
        print(f"Error in get_state: {e}")
        return jsonify({})


@app.route("/api/student-state", methods=["GET"])
def get_student_state():
    """Get a single student's state (fallback to global state)."""
    try:
        student_id = request.args.get("student_id", "")
        payload = dict(state)
        if student_id:
            payload["student_id"] = student_id
        return jsonify(payload)
    except Exception as e:
        print(f"Error in get_student_state: {e}")
        return jsonify({})


@app.route("/api/comprehension", methods=["POST"])
def post_comprehension():
    """Log a comprehension button press."""
    try:
        data = request.json
        state["comprehension_log"].append(data)
        return jsonify({"ok": True})
    except Exception as e:
        print(f"Error in post_comprehension: {e}")
        return jsonify({"ok": False, "error": str(e)}), 400


@app.route("/api/class-session", methods=["GET"])
def get_class_session():
    """Get sample class session data."""
    try:
        csv_path = os.path.join("data", "sample_class_session.csv")
        if not os.path.exists(csv_path):
            return jsonify([])
        df = pd.read_csv(csv_path)
        return jsonify(df.to_dict(orient="records"))
    except Exception as e:
        print(f"Error reading class session: {e}")
        return jsonify([])


if __name__ == "__main__":
    app.run(port=5000, debug=False, use_reloader=False)


@app.route("/api/comprehension", methods=["POST"])
def log_comprehension():
    """Log student comprehension button click."""
    try:
        data = request.get_json()
        comprehension_type = data.get('type', 'unknown')  # 'understood', 'mixed', 'needs_help'
        timestamp = data.get('timestamp', 0)
        
        # Update global state counters
        if comprehension_type == 'understood':
            simulator.current_state['comprehension']['understood'] += 1
        elif comprehension_type == 'mixed':
            simulator.current_state['comprehension']['mixed'] += 1
        elif comprehension_type == 'needs_help':
            simulator.current_state['comprehension']['needs_help'] += 1
            # Add alert if many students confused
            if simulator.current_state['comprehension']['needs_help'] > 10:
                simulator.current_state['alerts'].append({
                    "type": "warning",
                    "message": f"{simulator.current_state['comprehension']['needs_help']} students signaled confusion!",
                    "timestamp": timestamp
                })
        
        # Keep values bounded (0-30)
        for key in simulator.current_state['comprehension']:
            simulator.current_state['comprehension'][key] = min(30, simulator.current_state['comprehension'][key])
        
        print(f"[Comprehension] Received: {comprehension_type} | Current: {simulator.current_state['comprehension']}")
        
        return jsonify({"status": "ok", "comprehension": simulator.current_state['comprehension']})
    except Exception as e:
        print(f"Error in comprehension: {e}")
        return jsonify({"error": str(e)}), 500

