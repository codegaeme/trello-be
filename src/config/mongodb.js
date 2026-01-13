
import { MongoClient,ServerApiVersion } from "mongodb"
import { env } from "./environment"
const MONGODB_URI = env.MONGODB_URI
const DATABASE_NAME = env.DATABASE_NAME

let trelloDBInstance = null

const mongoClientInstance = new MongoClient(MONGODB_URI,{
    serverApi:{
        version:ServerApiVersion.v1,
        strict:true,
        deprecationErrors:true

    }
})
export const CONNECT_DB =async () => {
    await mongoClientInstance.connect()
    trelloDBInstance = mongoClientInstance.db(DATABASE_NAME)

}

export const GET_DB = () => {
    if (!trelloDBInstance) throw new Error('Must connect to Database first!')
        return trelloDBInstance
}
export const CLOSE_DB = async () => {  
  
    await mongoClientInstance.close()
}