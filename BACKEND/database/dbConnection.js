import mongoose from "mongoose";

export const dbConnection =()=>{
    mongoose.connect(process.env.MONGO_URI, {
        dbName: "Restraunt"
    })
    .then(()=>{
        console.log("Conected to database succesfully!");

    }).catch(err=>{
        console.log(`some error ocuured while connecting to database $(err)`);

    });

};cd 