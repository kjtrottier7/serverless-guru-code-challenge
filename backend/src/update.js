import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, UpdateCommand } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

export const handler = async (event) => {
    try {
        const id = event.pathParameters.id;
        const data = JSON.parse(event.body);

        const command = new UpdateCommand({
            TableName: process.env.TABLE_NAME,
            Key: { id },
            UpdateExpression: "SET #name = :name",
            ExpressionAttributeNames: {
                "#name": "name",
            },
            ExpressionAttributeValues: {
                ":name": data.name,
            },
            ReturnValues: "ALL_NEW",
        })

        const response = await docClient.send(command);

        return {
            statusCode: 200,
            body: JSON.stringify(response),
        };
    } catch (error) {
        console.error("Update Error:", error);
        return {
            statusCode: 500,
            body: JSON.stringify({ error: "Could not update item" }),
        };
    }
};