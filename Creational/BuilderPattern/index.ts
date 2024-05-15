export class Car {
  public type: CarType;
  public make: Make;
  public driveType: DriveType;
  public doors: number;

  public setType(type: CarType) {
    this.type = type;
  }

  public setMake(make: Make) {
    this.make = make;
  }

  public setDriveType(driveType: DriveType) {
    this.driveType = driveType;
  }

  public setDoors(doors: number) {
    if (doors < 3) {
      this.doors = 3;
    }

    this.doors = doors;
  }
}

type DriveType = "Manual" | "Automatic";

type Make = "BMW" | "Volvo" | "Ford";

type CarType = "Classic" | "Modern";

interface Builder {
  reset(): void;
  build(): void;
}

export class CarBuilder implements Builder {
  #car: Car;

  constructor() {
    this.reset();
  }

  public reset() {
    this.#car = new Car();
    return this;
  }

  public build() {
    const car = this.#car;
    this.reset();
    return car;
  }

  public setType(type: CarType) {
    this.#car.setType(type);
    return this;
  }

  public setDriveType(driveType: DriveType) {
    this.#car.setDriveType(driveType);
    return this;
  }

  public setMake(make: Make) {
    this.#car.setMake(make);
    return this;
  }

  public setDoors(doors: number) {
    this.#car.setDoors(doors);
    return this;
  }
}

const carBuilder = new CarBuilder();

const manualVolvo5Doors = carBuilder
  .setType("Classic")
  .setMake("Volvo")
  .setDoors(5)
  .build();

const automaticBMW3Doors = carBuilder
  .setType("Modern")
  .setMake("BMW")
  .setDoors(3)
  .setDriveType("Automatic")
  .build();
