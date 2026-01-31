import transporter from "../config/mailer.js";

const sendMail = async ({ to, subject, html }) => {
    try {
        console.log('to:',to);
        console.log('subject:',subject);
        console.log('html:',html);
        
        await transporter.sendMail({
            from: '"My App" <no-reply@myapp.com>',
            to,
            subject,
            html,
        });
        return true;
    } catch (error) {
        console.error("Send mail error:", error);
        return false;
    }
};


export const Nodemailer = { sendMail };
