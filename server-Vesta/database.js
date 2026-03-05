const { MongoClient } = require('mongodb');

async function getItemMen() {
    const connectionString = "mongodb://localhost:27017";
    const client = new MongoClient(connectionString);
    try {
        await client.connect();
        const database = client.db("ecommerce-Vesta");
        const collection = database.collection("MenGarments");
        const items = await collection.find({}).toArray();
        console.log(items);
        return items;
    } catch (error) {
        console.error("Error fetching items:", error);
    } finally {
        await client.close();
    }
}

async function getItemAccessories() {
    const connectionString = "mongodb://localhost:27017";
    const client = new MongoClient(connectionString);
    try {
        await client.connect();
        const database = client.db("ecommerce-Vesta");
        const collection = database.collection("Accessories");
        const items = await collection.find({}).toArray();
        console.log(items);
        return items;
    } catch (error) {
        console.error("Error fetching items:", error);
    } finally {
        await client.close();
    }
}

async function getItemKids() {
    const connectionString = "mongodb://localhost:27017";
    const client = new MongoClient(connectionString);
    try {
        await client.connect();
        const database = client.db("ecommerce-Vesta");
        const collection = database.collection("Kids");
        const items = await collection.find({}).toArray();
        console.log(items);
        return items;
    } catch (error) {
        console.error("Error fetching items:", error);
    } finally {
        await client.close();
    }
}

async function getItemSilks() {
    const connectionString = "mongodb://localhost:27017";
    const client = new MongoClient(connectionString);
    try {
        await client.connect();
        const database = client.db("ecommerce-Vesta");
        const collection = database.collection("Silks");
        const items = await collection.find({}).toArray();
        console.log(items);
        return items;
    } catch (error) {
        console.error("Error fetching items:", error);
    } finally {
        await client.close();
    }
}

async function getItemWedding() {
    const connectionString = "mongodb://localhost:27017";
    const client = new MongoClient(connectionString);
    try {
        await client.connect();
        const database = client.db("ecommerce-Vesta");
        const collection = database.collection("Weddingwear");
        const items = await collection.find({}).toArray();
        console.log(items);
        return items;
    } catch (error) {
        console.error("Error fetching items:", error);
    } finally {
        await client.close();
    }
}

async function getItemWomen() {
    const connectionString = "mongodb://localhost:27017";
    const client = new MongoClient(connectionString);
    try {
        await client.connect();
        const database = client.db("ecommerce-Vesta");
        const collection = database.collection("Women");
        const items = await collection.find({}).toArray();
        console.log(items);
        return items;
    } catch (error) {
        console.error("Error fetching items:", error);
    } finally {
        await client.close();
    }
}

module.exports = { getItemMen, getItemAccessories, getItemKids, 
    getItemSilks, getItemWedding, getItemWomen}
