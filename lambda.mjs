import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand, QueryCommand } from "@aws-sdk/lib-dynamodb";
import { randomUUID } from "node:crypto";

const db = DynamoDBDocumentClient.from(new DynamoDBClient({}));
const TableName = "ranking";
const responder = (statusCode, datos) => ({ statusCode, headers: { "content-type": "application/json" }, body: JSON.stringify(datos) });

export const handler = async (event) => {
  if (event.requestContext.http.method === "POST") {
    let d;
    try { d = JSON.parse(event.body); } catch { return responder(400, { error: "JSON inválido" }); }
    const apodo = String(d?.apodo ?? "").trim().slice(0, 15);
    const intentos = Number(d?.intentos), segundos = Number(d?.segundos);
    if (!apodo || !Number.isInteger(intentos) || intentos < 8 || intentos > 999 ||
        !Number.isInteger(segundos) || segundos < 1 || segundos > 99999)
      return responder(400, { error: "Datos inválidos" });
    // La clave de orden deja primero menos intentos y luego menos tiempo
    const orden = `${String(intentos).padStart(3, "0")}#${String(segundos).padStart(5, "0")}#${randomUUID()}`;
    await db.send(new PutCommand({ TableName, Item: { juego: "memoria", orden, apodo, intentos, segundos } }));
    return responder(201, { ok: true });
  }
  const r = await db.send(new QueryCommand({
    TableName, Limit: 10,
    KeyConditionExpression: "juego = :j",
    ExpressionAttributeValues: { ":j": "memoria" }
  }));
  return responder(200, r.Items.map(({ apodo, intentos, segundos }) => ({ apodo, intentos, segundos })));
};
