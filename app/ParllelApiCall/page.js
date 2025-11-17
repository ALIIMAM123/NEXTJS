

    const apis = [
        'https://jsonplaceholder.typicode.com/posts?_limit=5',
        'https://procodrr.vercel.app/?sleep=2000',
        'https://procodrr.vercel.app/?sleep=4000',
        'https://procodrr.vercel.app/?sleep=6000',
    ]

    const fetchApi = async(url) => {
        let response =   await fetch(url);
        return await response.json();

    }  

    const ParellelApiCallComponent = async() => {
        const result = await Promise.all(apis.map((api) => fetchApi(api)));
        const [todoList ,slowResponse1,slowResponse2,slowResponse3] = result;
        console.log(todoList ,slowResponse1,slowResponse2,slowResponse3)
        
        return (
            <>
            <h1>Parellel Api Calls</h1>
              {todoList.map((item) => (
            <div className="todo-wrapper-card" key={item.title}>
                <h2>{item.title}</h2>
                <p>{item.body}</p>
            </div>
            ))}

            <div>
                  {JSON.stringify(slowResponse1?.message)}
            </div>
            <div>
                  {JSON.stringify(slowResponse2?.message)}
            </div>
            <div>
                  {JSON.stringify(slowResponse3?.message)}
            </div>

            </>
        )
    }

    export default ParellelApiCallComponent;