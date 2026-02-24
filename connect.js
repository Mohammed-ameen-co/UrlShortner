const mongoose = require('mongoose');
//is function se DB connect hoga
async function connectMongoDb(url) {
    return mongoose.connect(url);
}

module.exports = {
    connectMongoDb,
}