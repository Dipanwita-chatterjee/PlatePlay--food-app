const imageKit=require('imagekit');
const { model } = require('mongoose');

const imagekit= new imageKit({
    publicKey:process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey:process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint:process.env.IMAGEKIT_URL_ENDPOINT
});

async function uploadFile(file,fileName) {
    const result=await imagekit.upload({
        file: file,   //required
        fileName: fileName  //required
    })
    return result;
}

module.exports={
    uploadFile
}