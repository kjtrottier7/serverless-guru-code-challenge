import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, DeleteCommand } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

export const handler = async (event) => {
    try {
        const id = event.pathParameters.id;

        const command = new DeleteCommand({
            TableName: process.env.TABLE_NAME,
            Key: { id },
        })

        const response = await docClient.send(command);

        return {
            statusCode: 200,
            body: JSON.stringify(response),
        };
    } catch (error) {
        console.error("Delete Error:", error);
        return {
            statusCode: 500,
            body: JSON.stringify({ error: "Could not delete item" }),
        };
    }
};