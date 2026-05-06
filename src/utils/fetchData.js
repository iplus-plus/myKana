async function fetchData(url) {
    let response = await fetch(url);
    if (!response.ok){
      throw new Error('Error when connect to server');
    }
    return response.json();
}

export default fetchData;
