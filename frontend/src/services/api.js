const API_URL = "http://localhost:3000";


// GET
export async function get(endpoint){

    const response = await fetch(
        API_URL + endpoint
    );

    return await response.json();

}



// POST
export async function post(endpoint, data){

    const response = await fetch(
        API_URL + endpoint,
        {
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(data)
        }
    );


    return await response.json();

}



// PUT
export async function put(endpoint, data){

    const response = await fetch(
        API_URL + endpoint,
        {
            method:"PUT",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(data)
        }
    );


    return await response.json();

}



// DELETE
export async function remove(endpoint){

    const response = await fetch(
        API_URL + endpoint,
        {
            method:"DELETE"
        }
    );


    return await response.json();

}