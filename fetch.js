function getData()
{
    fetch("https://jsonplaceholder.typicode.com/users").then((result)=>
    {
        return result.json()
    }).then((response)=>
    {
        console.log(response);
        
    }).catch((err)=>
    {
        console.log(err);
        
    })
}
// getData();