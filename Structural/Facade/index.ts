import {
  Header,
  Footer,
  SendDetails,
  EmailGenerator,
  Body,
} from "./thirdPartyEmailBuilderLibrary";

class EmailSenderFacade {
  sendEmail(to: string, message: string) {
    const sendDetails = new SendDetails("Standard sender", to);

    const header = new Header("Standard header");
    const body = new Body(message);
    const footer = new Footer("Standard Footer");

    const email = new EmailGenerator(sendDetails, header, body, footer);
    email.sendEmail();
  }
}

const emailSenderFacade = new EmailSenderFacade();

emailSenderFacade.sendEmail("fred@example.com", "Please respond");
emailSenderFacade.sendEmail("john@example.com", "Please respond");
emailSenderFacade.sendEmail("mike@example.com", "Please respond");
