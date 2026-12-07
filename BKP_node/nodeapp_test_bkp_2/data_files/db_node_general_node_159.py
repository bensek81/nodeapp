==============================
 frameworks  nodejs  dynamodb pagination nodejs  
==============================
const getAllData = async (params) => { 

    console.log("Querying Table");
    let data = await docClient.query(params).promise();

    if(data['Items'].length > 0) {
        allData = [...allData, ...data['Items']];
    }

    if (data.LastEvaluatedKey) {
        params.ExclusiveStartKey = data.LastEvaluatedKey;
        return await getAllData(params);

    } else {
        return data;
    }
}
  
==============================
159 at  Thu Oct 14 2021 20:40:05 GMT+0100 (GMT+01:00)
==============================
