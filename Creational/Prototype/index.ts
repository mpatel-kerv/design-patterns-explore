interface Prototype<T> {
  clone: () => T;
}

class Connection implements Prototype<Connection> {
  constructor(public address: string) {}
  connect(): boolean {
    console.log("connecting to " + this.address);
    return true;
  }

  clone(): Connection {
    return new Connection(this.address);
  }
}

class RestConnection extends Connection {
  constructor(public address: string, public restMethod: string) {
    super(address);
  }

  clone(): RestConnection {
    return new RestConnection(this.address, this.restMethod);
  }
}

const x = new RestConnection("wibble", "GET");

const y = x.clone();

console.log(y.connect());

// returns multi-plexed connections!!
export const connectionMultiplexer = (connections: Connection[]) => {
  const connectionClones = connections.map((connection) => connection.clone());
  return [...connectionClones, ...connections];
};
