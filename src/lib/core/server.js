const baseUri = process.env.NEXT_SERVER_BSE_URI
export const serverQuery = async (path) => {
    const res = await fetch(`${baseUri}${path}`);
    return res.json();
}
export const serverMutation = async (api, newCompany) =>{
    const res = await fetch(`${baseUri}${api}`,{
        method: "POST",
        headers:{
            'content-type' : 'application/json'
        },
        body: JSON.stringify(newCompany)
        
    })
    return res.json()
}