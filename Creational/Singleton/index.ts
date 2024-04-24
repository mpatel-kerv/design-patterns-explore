class Database {
  private static instance: Database | undefined;

  private constructor() {}

  public static getInstance() {
    if (!Database.instance) {
      Database.instance = new Database();
    }
    return Database.instance;
  }

  public connect() {
    console.log("Connection established");
  }
}

const db1 = Database.getInstance();
const db2 = Database.getInstance();

console.log(db1 === db2);

db1.connect();
