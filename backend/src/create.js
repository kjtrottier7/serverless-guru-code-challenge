import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb";
import { v4 as uuidv4 } from "uuid";

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Credentials": false,
};

export const handler = async (event) => {
    try {
        const data = JSON.parse(event.body);

        //error check
        if (!data.name || isNaN(Number(data.quantity)) || isNaN(Number(data.price))) {
            return {
                statusCode: 400,
                headers: CORS_HEADERS,
                body: JSON.stringify({ error: "Invalid Input" }),
            }; 
        }

        const currentDate = new Date().toISOString()
        const item = { 
            id: uuidv4(),                           //id of item
            name: data.name,                        //item name [string]
            quantity: data.quantity || 0,           //item quantity [int] (default 0)
            price: data.price || 0,                 //item price [float] (default 0)
            category: data.category || "Other",     //item category [string, dropdown] (default Other)
            createdAt: currentDate,                 //date at time of creation
            updatedAt: currentDate,                 //date at time of last update
        };

        const command = new PutCommand({
            TableName: process.env.TABLE_NAME,
            Item: item,
        })

        const response = await docClient.send(command);

        return {
            statusCode: 200,
            headers: CORS_HEADERS,
            body: JSON.stringify(item),
        };
    } catch (error) {
        console.error("Create Error:", error);
        return {
            statusCode: 500,
            headers: CORS_HEADERS,
            body: JSON.stringify({ error: "Could not create item" }),
        };
    }
};