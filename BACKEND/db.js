const mongoose = require ('mongoose');
// const mongoURI = 'mongodb://localhost:27017'; localhost resolves to ipv6
const mongoURI = 'mongodb://0.0.0.0:27017';      //0.0.0.0 resolves to ipv4

const connectToMongo = () => {
    // mongoose.connect(mongoURI,() =>{
    //     console.log("Connected to Mongo successfully");
    // })  
    // callbacks in mongoose.connect are depracated
    mongoose.connect(mongoURI)
    .then(()=>console.log("Connected to Mongo successfully"));
}

module.exports = connectToMongo;
