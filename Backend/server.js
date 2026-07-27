import http from 'node:http'
import { getDataFromDB } from './database/db.js'
import { sendJSONResponse } from './utils/sendJSONResponse.js'
import { filterJSONResponce } from './utils/filterJSONResponse.js'
import { filterQuery } from './utils/filterDataByQueryParams.js'

const PORT = 8000;


const server = http.createServer(async (req, res) => {
    const destinations = await getDataFromDB();

    const urlObj = new URL(req.url, `http://${req.headers.host}`);
    const queryObj = Object.fromEntries(urlObj.searchParams);
    console.log(queryObj);
    

    if (urlObj.pathname === '/api' && req.method === 'GET') {

        let filteredQueryData = filterQuery(destinations , queryObj);
        sendJSONResponse(res , 200 , filteredQueryData);
        
        

    } else if (req.url.startsWith('/api/continent') && req.method === 'GET') {
    
        const userContinent = req.url.split('/').pop().replace("+" , " ");
        const dataType = 'continent';
        const filteredData = filterJSONResponce(destinations , dataType , userContinent);
        sendJSONResponse(res ,200,filteredData);

    }else if(req.url.startsWith('/api/country') && req.method === "GET"){

        const userCountry = req.url.split('/').pop().replace("+" , " ");
        const dataType = 'country';
        const filteredData = filterJSONResponce(destinations , dataType , userCountry);
        sendJSONResponse(res,200,filteredData);

    } 
    
    else {
    
        sendJSONResponse(res , 404 , {error: "not found",message: "The requested route does not exist"});

    }
})

server.listen(PORT, () => console.log(`Server live at port : ${PORT}`))






    //you can use "startsWith(/api/continent)" instead of what is done at top 
    // and you can do the req.url.split('/').pop() it splits th req.url into a array after every encountering / and pop returns the last element which is continent itself
