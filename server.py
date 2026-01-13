import socket

server = socket.socket()
server.bind(("192.168.29.220", 5000))
server.listen(1)

print("Server started. Waiting for a client...")

conn, addr = server.accept()
print("Client connected:", addr)

while True:
    msg = conn.recv(1024).decode()
    if not msg:
        break
    print("Client:", msg)

    reply = input("You: ")
    conn.send(reply.encode())

conn.close()
server.close()
