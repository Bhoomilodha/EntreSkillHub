import http.server
import os
import sys

# Try multiple ports in case 8000 is occupied
PORTS_TO_TRY = [8000, 8001, 8080, 8888, 9000]

class Handler(http.server.SimpleHTTPRequestHandler):
    # This handler automatically serves files from the current directory where the script is executed.
    pass

if __name__ == "__main__":
    # Ensure working directory is the script's directory
    script_dir = os.path.dirname(os.path.abspath(__file__))
    os.chdir(script_dir)
    
    server = None
    active_port = None
    
    # Try ports sequentially until one works
    for port in PORTS_TO_TRY:
        try:
            # ThreadingHTTPServer processes requests concurrently, preventing keep-alive connection blocking
            server = http.server.ThreadingHTTPServer(("", port), Handler)
            active_port = port
            break
        except OSError as e:
            print(f"Port {port} is busy, trying next option...", file=sys.stderr)
            continue
            
    if server is None:
        print("ERROR: Could not find any free port to bind the server. Exiting.", file=sys.stderr)
        sys.exit(1)
        
    print("=" * 60)
    print("                ENTRESKILL HUB - CONCURRENT SERVER")
    print("=" * 60)
    print(f" Serving project files from: {script_dir}")
    print(f" URL: http://localhost:{active_port}")
    print(f" URL (Alternate): http://127.0.0.1:{active_port}")
    print(" Press Ctrl+C to stop the server.")
    print("=" * 60)
    
    # Flush stdout so it writes immediately in buffered logs
    sys.stdout.flush()
    
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped successfully.")
