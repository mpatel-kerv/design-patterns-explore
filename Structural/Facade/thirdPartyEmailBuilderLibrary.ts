export class SendDetails {
  constructor(public from: string, public to: string) {}
}

export class Header {
  constructor(public string: string) {}
}

export class Body {
  constructor(public string: string) {}
}

export class Footer {
  constructor(public string: string) {}
}

export class EmailGenerator {
  constructor(
    private sendDetails: SendDetails,
    private header: Header,
    private body: Body,
    private footer: Footer
  ) {}

  sendEmail() {
    console.log("-------Sending email:");

    console.log(`from: ${this.sendDetails.from}`);
    console.log(`to: ${this.sendDetails.to}`);

    console.log(this.header.string);
    console.log(this.body.string);
    console.log(this.footer.string);
  }
}
