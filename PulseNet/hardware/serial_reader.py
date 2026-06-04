import serial
import threading
import json


class ArduinoReader:
    def __init__(self, port, baud=9600):
        """
        Initialize Arduino reader.
        
        Args:
            port: Serial port (e.g., 'COM3')
            baud: Baud rate (default 9600)
        """
        self.port = port
        self.baud = baud
        self.latest = {
            "distance": 100,
            "noise": 0,
            "u": 0,
            "p": 0,
            "n": 0
        }
        self.connected = False
        self.serial_conn = None

    def start(self):
        """Start background thread for serial reading."""
        try:
            if not self.port:
                print("[ArduinoReader] No serial port configured.")
                return
            thread = threading.Thread(target=self._read_loop, daemon=True)
            thread.start()
        except Exception as e:
            print(f"Error starting ArduinoReader: {e}")

    def _read_loop(self):
        """Background loop for reading serial data."""
        try:
            if not self.port:
                return
            self.serial_conn = serial.Serial(self.port, self.baud, timeout=1)
            self.connected = True
            print(f"[ArduinoReader] Connected to {self.port} at {self.baud} baud")
            
            while True:
                try:
                    if self.serial_conn and self.serial_conn.in_waiting:
                        line = self.serial_conn.readline().decode('utf-8').strip()
                        
                        if line.startswith("{"):
                            try:
                                data = json.loads(line)
                                self.latest.update(data)
                            except json.JSONDecodeError:
                                pass
                except Exception as e:
                    print(f"Error reading from serial: {e}")
                    self.connected = False
                    break

        except Exception as e:
            print(f"Error in ArduinoReader._read_loop: {e}")
            self.connected = False

    def get_latest(self):
        """
        Get latest sensor data.
        
        Returns:
            dict: Latest sensor readings
        """
        try:
            return dict(self.latest)
        except Exception as e:
            print(f"Error in ArduinoReader.get_latest: {e}")
            return {
                "distance": 100,
                "noise": 0,
                "u": 0,
                "p": 0,
                "n": 0
            }

    def send_score(self, score):
        """
        Send attention score to Arduino.
        
        Args:
            score: float attention score 0.0-1.0
        """
        try:
            if not self.port:
                return
            score = max(0.0, min(1.0, float(score)))
            conn = serial.Serial(self.port, self.baud, timeout=1)
            message = f"SCORE:{score:.2f}\n"
            conn.write(message.encode('utf-8'))
            conn.close()
        except Exception as e:
            print(f"Error sending score to Arduino: {e}")
