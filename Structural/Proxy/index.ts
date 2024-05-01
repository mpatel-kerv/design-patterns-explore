interface AuthService {
  login(username: string, password: string): boolean;
}

class RealAuthService implements AuthService {
  login(username: string, password: string): boolean {
    // implement real login functionality
    return true;
  }
}

class LoggerAuthProxy implements AuthService {
  private realService: RealAuthService;

  constructor() {
    this.realService = new RealAuthService();
  }

  login(username: string, password: string) {
    this.logMessage(`Attempted login by ${username}`);
    const result = this.realService.login(username, password);
    if (result) {
      this.logMessage(`Successful login for ${username}`);
    }
    return result;
  }

  private logMessage(message: string) {
    console.log(message);
  }
}

const authService: AuthService = new LoggerAuthProxy();
const startSystem = (authService: AuthService) =>
  authService.login("testUser", "password");

startSystem(authService);
