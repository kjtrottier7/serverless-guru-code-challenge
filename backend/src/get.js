import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, GetCommand, ScanCommand } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Credentials": false,
};

export const handler = async (event) => {
    try {
        const id = event.pathParameters?.id;

        //Get item by ID
        if (id) {
            const command = new GetCommand({
                TableName: process.env.TABLE_NAME,
                Key: { id },
            })
            const response = await docClient.send(command);

            return {
                statusCode: 200,
                headers: CORS_HEADERS,
                body: JSON.stringify(response.Item),
            };
        //Get all items
        } else {
            const command = new ScanCommand({
                TableName: process.env.TABLE_NAME,
            })
            const response = await docClient.send(command)

            return {
                statusCode: 200,
                headers: CORS_HEADERS,
                body: JSON.stringify(response.Items),
            };
        }   
    } catch (error) {
        console.error("Get Error:", error);
        return {
            statusCode: 500,
            headers: CORS_HEADERS,
            body: JSON.stringify({ error: "Could not retrieve items" }),
        };
    }
};