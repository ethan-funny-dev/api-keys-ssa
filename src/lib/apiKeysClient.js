async function requestJson(url, options) {
    const res = await fetch(url, options);
    if (!res.ok) throw new Error((await res.text()) || "Request failed");
    return res.status === 204 ? null : res.json();
}
  
export function listKeys() {
    return requestJson("/api/keys", { method: "GET" });
}

export function createKey(body) {
    return requestJson("/api/keys", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
    });
}
  
export function updateKey(id, body) {
    return requestJson(`/api/keys/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
}
  
export function deleteKey(id) {
    return requestJson(`/api/keys/${id}`, { method: "DELETE" });
}