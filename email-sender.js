const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "jouda.gmc@gmail.com",
        pass: "azerty1234567"
    }
});

const mailOptions = {
    from: "jouda.gmc@gmail.com",
    to: "gomycode@gmail.com",
    subject: "Hello ",
    text: "This is a test email sent from Node.js project "
};

transporter.sendMail(mailOptions, function(error, info){
    if (error) {
        console.log(error);
    } else {
        console.log("Email sent: " + info.response);
    }
});