const API_URL = "https://web-production-8a50e.up.railway.app/"; // 🔹 change after Railway deploy

document.getElementById("startService").onclick = async () => {
  const res = await fetch(`${API_URL}/start`);
  const data = await res.json();
  document.getElementById("qr").innerHTML = `<img src="${data.qr}" />`;
  document.getElementById("msgForm").style.display = "block";
};

document.getElementById("sendMsg").onclick = async () => {
  const msg = document.getElementById("message").value;
  const nums = document.getElementById("numbers").value.split(",");
  await fetch(`${API_URL}/send`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ numbers: nums, message: msg })
  });
  alert("Message Sent!");
};

document.getElementById("endService").onclick = async () => {
  await fetch(`${API_URL}/end`);
  alert("Service Ended!");
  document.getElementById("msgForm").style.display = "none";
};
