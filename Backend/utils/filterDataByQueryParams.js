export const filterQuery = (data , queryObj)=>{
    const filteredQuery = data.filter((ele)=>{
        for(const [key,value] of Object.entries(queryObj)){
            
            let data = String(ele[key]).toLowerCase();
            let userRequest = String(value).replaceAll('+' , ' ').toLowerCase();

            if(data !== userRequest){
                return false;
            }
        }
        return true;
    })
    return filteredQuery;
}

//String function are very useful in handling different types of datas and comparing between alike datatypes

// we can also use JSON.parse() metod where we can pass 'true' or 'false' which will convert them from string format to boolean format 
//To make this work, the string must contain only lowercase valid JSON text without extra quotes inside it.


