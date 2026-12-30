const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

const parseJson = (text) => {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
};

async function request(method, path, body, options = {}) {
  const headers = new Headers(options.headers);
  const isFormData = body instanceof FormData;

  if (body !== undefined && !isFormData) {
    headers.set("Content-Type", "application/json");
  }

  let response;
  let text;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      ...options,
      method,
      headers,
      body: body === undefined || isFormData ? body : JSON.stringify(body),
      credentials: "include", // sends the HTTP-only auth cookie
    });
    text = await response.text();
  } catch (error) {
    if (error.name === "AbortError") throw error;
    throw new ApiError(0, "Unable to reach the server. Please try again.");
  }

  const result = parseJson(text);

  if (!response.ok || !result?._status) {
    throw new ApiError(
      response.status,
      result?.message || "Something went wrong. Please try again.",
    );
  }

  return result._data;
}

export const api = {
  get: (path, options) => request("GET", path, undefined, options),
  post: (path, body, options) => request("POST", path, body, options),
  patch: (path, body, options) => request("PATCH", path, body, options),
  delete: (path, options) => request("DELETE", path, undefined, options),
};
