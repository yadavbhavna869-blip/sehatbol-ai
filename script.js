
* {
  box-sizing: border-box;
  font-family: Arial, sans-serif;
}

body {
  margin: 0;
  background: #edf5f1;
  color: #183047;
}

.app {
  max-width: 550px;
  margin: auto;
  background: white;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

header {
  background: #0875e1;
  color: white;
  text-align: center;
  padding: 20px;
  border-radius: 0 0 20px 20px;
}

header h1 {
  margin: 0;
}

header p {
  margin-bottom: 0;
}

.screen {
  padding: 22px;
  flex: 1;
  text-align: center;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.hidden {
  display: none !important;
}

button {
  cursor: pointer;
  border: none;
  border-radius: 12px;
  padding: 15px;
  font-size: 17px;
}

.lang {
  margin: 10px 0;
  color: white;
  font-weight: bold;
}

.hi {
  background: #198754;
}

.en {
  background: #0875e1;
}

#chat-screen {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.chat {
  flex: 1;
  min-height: 350px;
  max-height: 65vh;
  overflow-y: auto;
  padding: 15px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.msg {
  padding: 13px;
  border-radius: 15px;
  max-width: 90%;
  white-space: pre-wrap;
  line-height: 1.5;
  overflow-wrap: anywhere;
}

.bot {
  background: #e7f0ff;
  align-self: flex-start;
}

.user {
  background: #198754;
  color: white;
  align-self: flex-end;
}

.controls {
  padding: 14px;
  background: #f5f6f7;
}

.mic {
  width: 100%;
  background: #dc3545;
  color: white;
  font-weight: bold;
}

.listening {
  background: #fd7e14;
}

.inputrow {
  display: flex;
  gap: 8px;
  margin-top: 10px;
}

input {
  flex: 1;
  min-width: 0;
  padding: 13px;
  border: 1px solid #bbb;
  border-radius: 10px;
  font-size: 16px;
}

.send {
  background: #0875e1;
  color: white;
}

.restart {
  width: 100%;
  margin-top: 10px;
  background: #6c757d;
  color: white;
}

.note {
  font-size: 12px;
  color: #666;
  text-align: center;
  padding: 10px;
}
