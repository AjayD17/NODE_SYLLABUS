import socket

client = socket.socket()
client.connect(("192.168.29.220", 5000))

while True:
    msg = input("You: ")
    client.send(msg.encode())

    reply = client.recv(1024).decode()
    print("Server:", reply)
