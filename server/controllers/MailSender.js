const QueryMail = require('../Mail Templates/QueryMail');
const User = require('../models/User');
const mailSender = require('../utils/mailsender');

async function MailSender(req,res){
    try{
        const {title,message,email} = req.body;
        const id = req.user.id;

        if(!title || !message){
            return res.status(400).json({
                success: false,
                message: "All fields are compulsory",
            });
        }

        const userDetails = await User.findOne({_id: id});
        const sName = `${userDetails.fname} ${userDetails.lname}`;
        const sEmail = userDetails.email;
        const role = userDetails.role;
        const body = QueryMail(title,message,sName,sEmail,role)
        

        const info = await mailSender(email,`Message From a ${role[0].toUpperCase()+role.slice(1)} - Alumni Portal, IIIT Pune`,body);

        return res.status(200).json({
            success: true,
            message: "Mail sent successfully",
        });
    }catch(err){
        console.log(err.message);
        return res.status(500).json({
            success: false,
            message: err.message,
        })
    }
}

module.exports = MailSender