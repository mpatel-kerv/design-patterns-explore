interface VendingMachineState {
  insertCoin(): void;
  dispenseItem(): void;
}

class ReadyState implements VendingMachineState {
  private vendingMachine: VendingMachine;

  constructor(vendingMachine: VendingMachine) {
    this.vendingMachine = vendingMachine;
  }

  insertCoin(): void {
    console.log("Coin inserted");

    this.vendingMachine.changeState(new DispensingState(this.vendingMachine));
  }

  dispenseItem(): void {
    console.log("Please insert a coin");
  }
}

class DispensingState implements VendingMachineState {
  private vendingMachine: VendingMachine;

  constructor(vendingMachine: VendingMachine) {
    this.vendingMachine = vendingMachine;
  }

  insertCoin(): void {
    console.log("Already dispensing an item...");
  }

  dispenseItem(): void {
    console.log("Item dispensed");

    this.vendingMachine.changeState(new ReadyState(this.vendingMachine));
  }
}

class OutOfStockState implements VendingMachineState {
  private vendingMachine: VendingMachine;

  constructor(vendingMachine: VendingMachine) {
    this.vendingMachine = vendingMachine;
  }

  insertCoin(): void {
    console.log("Sorry out of stock");
  }

  dispenseItem(): void {
    console.log("Sorry out of stock");
  }
}

class VendingMachine {
  private state: VendingMachineState;

  constructor() {
    this.state = new ReadyState(this);
  }

  changeState(newState: VendingMachineState): void {
    this.state = newState;
  }

  insertCoin(): void {
    this.state.insertCoin();
  }

  dispenseItem(): void {
    this.state.dispenseItem();
  }
}

const vendingMachine = new VendingMachine();

// READY STATE
vendingMachine.dispenseItem(); // Please insert a coin
vendingMachine.insertCoin(); // coin inserted
// DISPENSING STATE
vendingMachine.dispenseItem(); // Item dispensed
// READY STATE
vendingMachine.insertCoin(); // coin inserted
vendingMachine.insertCoin(); // Already dispensing an item...
