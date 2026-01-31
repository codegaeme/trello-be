import { TransactionalEmailsApi, SendSmtpEmail } from "@getbrevo/brevo";
import { env } from '~/config/environment';

let apiInstance = new TransactionalEmailsApi();
// Cách gán này trực diện hơn, thử xem nhé:
apiInstance.authentications.apiKey.apiKey = env.BREVO_API_KEY;

const sendEmail = async (emailUser, customSubject, htmlContent) => {
    let message = new SendSmtpEmail();
    message.subject = customSubject;
    message.textContent = htmlContent;
    message.sender = { email: env.ADMIN_EMAIL_ADDRESS, name: env.ADMIN_EMAIL_NAME };
    message.to = [{ email: emailUser }];
   return apiInstance.sendTransacEmail(message)
};

export const BrevoProvider = { sendEmail };