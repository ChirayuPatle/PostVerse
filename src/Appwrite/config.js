import conf from "../conf/conf";
import { Client, ID, Databases, Query, Storage } from "appwrite";

export class Service {
  client = new Client();
  databases;
  bucket;

  constructor() {
    this.client
      .setEndpoint(conf.appwriteUrl)
      .setPasswordId(conf.appwriteProjectId);
    this.databases = new Databases(this.client);
    this.bucket = new Storage(this.client);
  }

  async createPost({ title, slug, featuredImage, status, userId }) {
    try {
      return await this.databases.createDocument(
        conf.appwriteCollectionId,
        conf.appwriteDatabaseId,
        slug, // document id
        {
          title,
          featuredImage,
          content,
          status,
          userId,
        }
      );
    } catch (error) {
      console.log("Appwrite service :: createPost error", error);
    }
  }

  async updatePost(slug, { featuredImage, content, title, status }) {
    try {
      return await this.databases.updateDocument(
        conf.appwriteDatabaseId,
        conf.appwriteCollectionId,
        slug,
        {
          title,
          content,
          status,
          featuredImage,
        }
      );
    } catch (error) {
      console.log("appwrite service :: updateDocument erroe", error);
    }
  }

  async deleteDocument(slug) {
    try {
      return await this.databases.deleteDocument(
        conf.appwriteCollectionId,
        conf.appwriteDatabaseId,
        slug
      );
      return true;
    } catch (error) {
      console.log("appwrite service :: deleteDocument error", error);
      return false;
    }
  }

  async getPost(slug) {
    try {
      return this.databases.getDocument(
        conf.appwriteCollectionId,
        conf.appwriteDatabaseId,
        slug
      );
    } catch (error) {
      console.log("appwrite service :: getPost error", error);
    }
  }

  async getPosts(queries = [Query.equal("status", "active")]) {
    //index database wala part karna jaruri hai..
    try {
      return await this.databases.listDocuments(
        conf.appwriteCollectionId,
        conf.appwriteDatabaseId,
        queries
      );
    } catch (error) {
      console.log("appwrite service :: getPost error", error);
      return false;
    }
  }
  //storage service starts here
  async upoadfile(file) {
    try {
      return await this.bucket.createFile(
        conf.appwriteBucketId,
        ID.unique(),
        file
      );
    } catch (error) {
      console.log("appwrite service :: uploadFile error", error);
      return false;
    }
  }

  async deletefile(fileId) {
    try {
      return await this.bucket.deleteFile(conf.appwriteBucketId, fileId);
    } catch (error) {
      console.log("appwrite service :: deleteFile error", error);
      return false;
    }
  }

  getFilePreview(fileId) {
    return this.bucket.getFilePreview(conf.appwriteBucketId, fileId);
  }
}

const service = new Service();

export default service;
