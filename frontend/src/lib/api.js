const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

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

function connect(method, path, body, options = {}) {
  const headers = new Headers(options.headers);
  const isFormData = body instanceof FormData;

  if (body !== undefined && !isFormData) {
    headers.set("Content-Type", "application/json");
  }

  return fetch(`${BASE_URL}${path}`, {
    ...options,
    method,
    headers,
    body: body === undefined || isFormData ? body : JSON.stringify(body),
    credentials: "include",
  });
}

function toConnectionError(error, message) {
  return error.name === "AbortError" ? error : new ApiError(0, message);
}

function toResponseError(response, result) {
  return new ApiError(
    response.status,
    result?.message || "Something went wrong. Please try again.",
  );
}

async function request(method, path, body, options) {
  let response;
  let text;
  try {
    response = await connect(method, path, body, options);
    text = await response.text();
  } catch (error) {
    throw toConnectionError(
      error,
      "Unable to reach the server. Please try again.",
    );
  }

  const result = parseJson(text);
  if (!response.ok || !result?._status) throw toResponseError(response, result);

  return result._data;
}

async function* stream(path, body, options) {
  let response;
  try {
    response = await connect("POST", path, body, options);
  } catch (error) {
    throw toConnectionError(
      error,
      "Unable to reach the server. Please try again.",
    );
  }

  if (!response.ok) {
    const text = await response.text().catch(() => "");
    throw toResponseError(response, parseJson(text));
  }

  const reader = response.body
    .pipeThrough(new TextDecoderStream())
    .getReader();
  let buffer = "";

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) return;

      buffer += value;
      const lines = buffer.split("\n");
      buffer = lines.pop();
      for (const line of lines) {
        if (line) yield JSON.parse(line);
      }
    }
  } catch (error) {
    throw toConnectionError(
      error,
      "The connection was lost. Please try again.",
    );
  } finally {
    reader.cancel().catch(() => {});
  }
}

export const api = {
  get: (path, options) => request("GET", path, undefined, options),
  post: (path, body, options) => request("POST", path, body, options),
  patch: (path, body, options) => request("PATCH", path, body, options),
  delete: (path, options) => request("DELETE", path, undefined, options),
  stream,
};
