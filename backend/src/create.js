import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb";
import { v4 as uuidv4 } from "uuid";

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

export const handler = async (event) => {
    try {
        const data = JSON.parse(event.body);

        const item = { 
            id: uuidv4(),
            name: data.name,
            createdAt: new Date().toISOString(),
        };

        const command = new PutCommand({
            TableName: process.env.TABLE_NAME,
            Item: item,
        })

        const response = await docClient.send(command);

        return {
            statusCode: 200,
            body: JSON.stringify(item),
        };
    } catch (error) {
        console.error("Create Error:", error);
        return {
            statusCode: 500,
            body: JSON.stringify({ error: "Could not create item" }),
        };
    }
};