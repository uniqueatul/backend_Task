
const user = require('../models/userModels');

exports.createUser = async(req , res) => {
    try{
        const user = await user.create(req.body);
        res.json(user);
    }
    catch(error) {
        res.status(500).json({message: error.message});
    }
};

exports.getusers = async(req , res) => {
    try{
        const users = await user.find();
        res.json(users);

    }
    catch(error){
        res.status(500).json({message: error.message});

    }
};

exports .updateUser = async(req , res) => {
    try{
        const user = await user.findByIdAndUpdate(req.params.id ,req.body , {new:true});
        res.json(user);
    }
    catch(error){
        res.status(500).json({message: error.message});
}

};

exports.deleteUser = async(req , res) => {
    try{
        await user.findByIdAndDelete(req.params.id);
        res.json({message: 'user deleted'});

    }catch(error) {
        res.status(500).json({message: error.message});
    }
};