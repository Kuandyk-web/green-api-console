const responseField = document.getElementById("responseField");

function getCredentials() {
  const idInstance = document.getElementById("idInstance").value.trim();
  const apiTokenInstance = document.getElementById("apiTokenInstance").value.trim();

  if (!idInstance || !apiTokenInstance) {
    throw new Error("Введите idInstance и ApiTokenInstance");
  }

  return { idInstance, apiTokenInstance };
}

function getApiUrl(method) {
  const { idInstance, apiTokenInstance } = getCredentials();
  return `https://api.green-api.com/waInstance${idInstance}/${method}/${apiTokenInstance}`;
}

function showResponse(data) {
  responseField.textContent = JSON.stringify(data, null, 2);
}

function showError(error) {
  responseField.textContent = JSON.stringify({
    error: true,
    message: error.message
  }, null, 2);
}

function getChatId() {
  let phone = document.getElementById("phone").value.trim();

  if (!phone) {
    throw new Error("Введите номер телефона");
  }

  phone = phone.replace(/\D/g, "");

  return `${phone}@c.us`;
}

async function request(method, body = null) {
  try {
    responseField.textContent = "Загрузка...";

    const options = body
      ? {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body)
        }
      : { method: "GET" };

    const res = await fetch(getApiUrl(method), options);
    const data = await res.json();

    showResponse(data);
  } catch (error) {
    showError(error);
  }
}

function getSettings() {
  request("getSettings");
}

async function getStateInstance() {
  try {
    responseField.textContent = "Загрузка...";

    const res = await fetch(getApiUrl("getStateInstance"));
    const data = await res.json();

    document.getElementById("statusBox").textContent =
      "Status: " + data.stateInstance;

    showResponse(data);

  } catch (error) {
    showError(error);
  }
}

function sendMessage() {
  const message = document.getElementById("message").value.trim();

  if (!message) {
    showError(new Error("Введите текст сообщения"));
    return;
  }

  request("sendMessage", {
    chatId: getChatId(),
    message
  });
}

function sendFileByUrl() {
  const urlFile = document.getElementById("fileUrl").value.trim();
  const fileName = document.getElementById("fileName").value.trim();

  if (!urlFile || !fileName) {
    showError(new Error("Введите URL файла и имя файла"));
    return;
  }

  request("sendFileByUrl", {
    chatId: getChatId(),
    urlFile,
    fileName,
    caption: "Файл отправлен через GREEN-API"
  });
}
