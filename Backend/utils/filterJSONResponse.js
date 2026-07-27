export const filterJSONResponce = (data , dataType , userPayload)=>{
    const filteredData = data.filter((ele)=>{
        return ele[dataType].toLowerCase() === userPayload.toLowerCase();
    })

    return filteredData;
}