import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, UpdateCommand } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Credentials": false,
};

export const handler = async (event) => {
    try {
        const id = event.pathParameters.id;
        const data = JSON.parse(event.body);

        //values that can be changed
        const updateValues = ["name", "quantity", "price", "category"];
        const updateParts = [];
        const expressionAttributeValues = {};
        const expressionAttributeNames = {};

        //loop though all updatable values and new values
        for (const val of updateValues) {
            if (data[val] !== undefined) {
                const attributeKey = `#${val}`;
                const valueKey = `:${val}`;

                updateParts.push(`${attributeKey} = ${valueKey}`);
                expressionAttributeNames[attributeKey] = val;
                expressionAttributeValues[valueKey] = data[val];
            }
        }

        //always update updatedAt field
        updateParts.push("#updatedAt = :updatedAt");
        expressionAttributeNames["#updatedAt"] = "updatedAt";
        expressionAttributeValues[":updatedAt"] = new Date().toISOString();

        const command = new UpdateCommand({
            TableName: process.env.TABLE_NAME,
            Key: { id },
            UpdateExpression: `SET ${updateParts.join(", ")}`,
            ExpressionAttributeNames: expressionAttributeNames,
            ExpressionAttributeValues: expressionAttributeValues,
            ReturnValues: "ALL_NEW",
        })

        const response = await docClient.send(command);

        return {
            statusCode: 200,
            headers: CORS_HEADERS,
            body: JSON.stringify(response),
        };
    } catch (error) {
        console.error("Update Error:", error);
        return {
            statusCode: 500,
            headers: CORS_HEADERS,
            body: JSON.stringify({ error: "Could not update item" }),
        };
    }
};