import { Request, Response } from "express";
import { connection } from "../config/db";


export const AddProduct=async(req:Request, res:Response)=>{
    try{
        const {category, name, details , price, image_url}=req.body;
        if(!category || !name || !details || !price || !image_url){
            return res.status(401).json({
                status:false,
                message:"all field must be required to field...",
            });
        }

        const query=`INSERT INTO product(category, name, details, price, image_url) VALUES(?, ?, ?, ?, ?)`;
        connection.query(query,[category, name, details, price, image_url],(err)=>{
            if(err){
                return res.status(404).json({
                    status:false,
                    message:"error while inserting the data...",
                });
            }

            return res.status(201).json({
                status:true,
                message:"product added successfully...",
            });
        });

    }catch(err){
        return res.status(500).json({
            status:500,
            message:"internal server error...",
        })
    }
}


export const DeleteProduct=async(req:Request, res:Response)=>{
    try{
        const {id}=req.body;
        if(!id){
            return res.status(401).json({
                status:false,
                message:"id should have to add...",
            });
        }

        const query=`DELETE FROM product WHERE id = ?`;
        connection.query(query,[id],(err)=>{
            if(err){
                return res.status(404).json({
                    status:false,
                    message:"error is occured during the product deletetion...",
                });
            }

            return res.status(200).json({
                status:true,
                message:"the product deleted successfully...",
            });
        })
    }catch(err){
        return res.status(500).json({
            status:false,
            message:"internal server error...",
        });
    }
}