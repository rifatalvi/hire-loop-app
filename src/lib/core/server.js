const baseUri = process.env.NEXT_SERVER_BSE_URI
export const serverQuery = async (path) => {
    const res = await fetch(`${baseUri}${path}`);
    if (!res.ok) {
        throw new Error(`GET ${path} failed with status ${res.status}`);
    }
    return res.json();
}
export const serverMutation = async (api, data, method = 'POST') => {
    const res = await fetch(`${baseUri}${api}`, {
        method: method,
        headers: {
            'content-type': 'application/json'
        },
        body: JSON.stringify(data)
    })
    if (!res.ok) {
        const body = await res.text().catch(() => '');
        throw new Error(`${method} ${api} failed with status ${res.status}: ${body}`);
    }
    return res.json()
}