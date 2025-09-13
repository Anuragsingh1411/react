import { Client, Account, ID , Databases , Storage, Query } from "appwrite";
import conf from "../conf/conf.js";

export class Service{
    client = new Client();
    databases;
    bucket;
    constructor(){
        this.client
            .setEndpoint(conf.appwriteUrl) // Your API Endpoint
            .setProject(conf.projectId);
        this.databases = new Databases(this.client);
        this.bucket = new Storage(this.client);
    }
    async createPost({title , slug , content, featuredImage , status}){
        try {
            return await this.databases.createDocument(conf.databaseId, conf.tableId, slug, { title , content, featuredImage , status });
            
        } catch (error) {
            console.log( "Appwrite service :: createPost :: error :: ", error);
        }
    }
    async updatePost(slug, {title ,  content, featuredImage , status}){
        try{
            return await this.databases.updateDocument(conf.databaseId, conf.tableId, slug, { title , content, featuredImage , status });
        }
        catch(error){
            console.log( "Appwrite service :: updatePost :: error :: ", error);
        }
    }
    async deletePost(slug){
        try{
                return await this.databases.deleteDocument(conf.databaseId, conf.tableId, slug);
        }
        catch(error){
            console.log( "Appwrite service :: deletePost :: error :: ", error);
            return false;
        }
    }
    async getPost(slug){
        try{
            return await this.databases.getDocument(conf.databaseId, conf.tableId, slug);
        }
        catch(error){
            console.log( "Appwrite service :: getPost :: error :: ", error);
        }
    }
    async getPosts(Queries = [Query.equal("status" , "active")]){
        try{
            return await this.databases.listDocuments(conf.databaseId, conf.tableId, Queries);
        }
        catch(error){
            console.log( "Appwrite service :: getPosts :: error :: ", error);
            return false;
        }
    }
    async uploadFile(file){
        try{
            return await this.bucket.createFile(conf.bucketId, ID.unique(), file);

        }
        catch(error){
            console.log( "Appwrite service :: uploadFile :: error :: ", error);
            return false;
        }
    }
    async deleteDocument(fileId){
        try{
            await this.bucket.deleteFile(conf.bucketId, fileId);
            return true;
        }
        catch(error){
            console.log( "Appwrite service :: deleteDocument :: error :: ", error);
        }
    }
    getFilePreview(fileId){
        return this.bucket.getFilePreview(conf.bucketId, fileId);
    }
}

const service = new Service();
export default service;
